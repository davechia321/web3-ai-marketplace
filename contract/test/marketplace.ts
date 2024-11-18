const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Marketplace", function () {
    let marketplace: any;
    let oracleOwner: any, user: any, oracleContract: any, userContract: any;
    let accessTester = new ethers.VoidSigner("0x1111111111111111111111111111111111111111", ethers.provider);
    const subscriptionPrice = ethers.parseEther("0.1");

    before(async function () {
        // Get signers
        [oracleOwner, user] = await ethers.getSigners();

        marketplace = await hre.ethers.deployContract("Marketplace");

        // Mock oracle contract address
        oracleContract = oracleOwner.address;
        userContract = user.address;
    });

    it("Should allow oracle owner to register an oracle with a price", async function () {
        await expect(marketplace.connect(oracleOwner).registerOracle(oracleContract, subscriptionPrice))
            .to.emit(marketplace, "OracleRegistered")
            .withArgs(oracleContract, oracleOwner.address, subscriptionPrice);

        // Verify oracle is registered
        const oracleInfo = await marketplace.oracles(oracleContract);
        expect(oracleInfo.owner).to.equal(oracleOwner.address);
        expect(oracleInfo.price).to.equal(subscriptionPrice);
        expect(oracleInfo.registered).to.equal(true);
    });

    it("Should not allow duplicate oracle registration", async function () {
        await expect(marketplace.connect(oracleOwner).registerOracle(oracleContract, subscriptionPrice))
            .to.be.revertedWith("Oracle already registered");
    });

    it("Should allow oracle to check access permission for accessTester user", async function () {
        const hasAccess = await marketplace.checkAccess(accessTester.address);
        expect(hasAccess).to.be.true;
    });

    it("Should allow user to subscribe to an oracle with the correct payment", async function () {
        await expect(marketplace.connect(user).subscribe(oracleContract, userContract, { value: subscriptionPrice }))
            .to.emit(marketplace, "SubscriptionCreated")

        // Verify subscription expiration is set
        const expiration = await marketplace.subscriptions(userContract, oracleContract);
        expect(expiration).to.be.gt(0); // Should have a non-zero expiration timestamp
    });

    it("Should allow oracle to check access permission for subscribed user", async function () {
        // Check if user has access
        const hasAccess = await marketplace.connect(oracleOwner).checkAccess(userContract);
        expect(hasAccess).to.be.true;
    });

    it("Should fail if user subscribes with incorrect payment", async function () {
        const incorrectPayment = ethers.parseEther("0.05");
        await expect(marketplace.connect(user).subscribe(oracleContract, userContract, { value: incorrectPayment }))
            .to.be.revertedWith("Incorrect payment");
    });

    it("Should deny access permission if subscription has expired", async function () {
        // Fast forward time to after subscription expiry (assuming 30 days)
        await ethers.provider.send("evm_increaseTime", [30 * 24 * 60 * 60 + 1]); // 30 days and 1 second
        await ethers.provider.send("evm_mine", []);

        const hasAccess = await marketplace.connect(oracleOwner).checkAccess(userContract);
        expect(hasAccess).to.be.false;
    });

    it("Should transfer subscription fee to oracle owner", async function () {
        // Record initial balance of oracle owner
        const initialBalance = await ethers.provider.getBalance(oracleOwner.address);

        // User subscribes and fee is transferred
        await expect(() => marketplace.connect(user).subscribe(oracleContract, userContract, { value: subscriptionPrice }))
            .to.changeEtherBalance(oracleOwner, subscriptionPrice);

        const finalBalance = await ethers.provider.getBalance(oracleOwner.address);
        expect(finalBalance).to.equal(initialBalance + subscriptionPrice);
    });
});
