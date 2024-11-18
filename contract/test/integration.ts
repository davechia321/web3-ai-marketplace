const { expect } = require("chai");
const { ethers } = require("hardhat");

const AIOracleInfo = {
    name: "Bitcoin Price Prediction Contract",
    description: "This smart contract leverages AI models to predict future Bitcoin price movements based on historical data, market sentiment, and technical indicators.",
}
describe("Integration", function () {
    let marketplace: any;
    let oracleOwner: any, user: any, oracleContract: any, userContract: any;
    let accessTester = new ethers.VoidSigner("0x1111111111111111111111111111111111111111", ethers.provider);

    const subscriptionPrice = ethers.parseEther("0.1");

    before(async function () {
        // Get signers
        [oracleOwner, user] = await ethers.getSigners();

        marketplace = await hre.ethers.deployContract("Marketplace");
        console.log("marketplace", marketplace.target);

        oracleContract = await hre.ethers.deployContract("AIOracle", [AIOracleInfo.name, AIOracleInfo.description]);
        console.log("oracleContract", oracleContract.target);
        userContract = user.address;
    });

    describe("AIOracle", function () {
        it("should set a accessController by owner", async function () {
            const tx = await oracleContract.connect(oracleOwner).setAccessController(marketplace.target);
            await tx.wait();
        });

        it("should add a question by owner", async function () {
            const questionText = "What is Ethereum?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

            const tx = await oracleContract.connect(oracleOwner).addQuestion(questionText);
            await tx.wait();

            const question = await oracleContract.questions(questionId);
            expect(question.text).to.equal(questionText);
            expect(question.exists).to.be.true;
        });

        it("should update answer by owner", async function () {
            const questionText = "What is Ethereum?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));
            const answerText = "Ethereum is a decentralized platform.";

            const tx = await oracleContract.connect(oracleOwner).updateAnswer(questionId, answerText);
            await tx.wait();

            const question = await oracleContract.questions(questionId);
            expect(question.answer).to.equal(answerText);
        });

        it("should restrict addQuestion and updateAnswer to only owner", async function () {
            const questionText = "What is Solidity?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

            await expect(
                oracleContract.connect(user).addQuestion(questionText)
            ).to.be.revertedWith("Ownable: caller is not the owner");

            await expect(
                oracleContract.connect(user).updateAnswer(questionId, "Solidity is a programming language.")
            ).to.be.revertedWith("Ownable: caller is not the owner");
        });

        it("should restrict getQuestion to accessible users only", async function () {
            const questionText = "What is Blockchain?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

            await expect(
                oracleContract.connect(user).getQuestion(questionId)
            ).to.be.revertedWith("Access denied");
        });
    });

    describe("Marketplace", function () {
        it("Should allow oracle owner to register an oracle with a price", async function () {
            const tx = await marketplace.connect(oracleOwner).registerOracle(oracleContract.target, subscriptionPrice);
            await tx.wait();

            // Verify oracle is registered
            const oracleInfo = await marketplace.oracles(oracleContract.target);
            expect(oracleInfo.owner).to.equal(oracleOwner.address);
            expect(oracleInfo.price).to.equal(subscriptionPrice);
            expect(oracleInfo.registered).to.equal(true);
        });

        it("Should not allow duplicate oracle registration", async function () {
            await expect(marketplace.connect(oracleOwner).registerOracle(oracleContract, subscriptionPrice))
                .to.be.revertedWith("Oracle already registered");
        });

        it("Should allow user to subscribe to an oracle with the correct payment", async function () {
            const tx = await marketplace.connect(user).subscribe(oracleContract, userContract, { value: subscriptionPrice });
            await tx.wait();

            // Verify subscription expiration is set
            const expiration = await marketplace.subscriptions(userContract, oracleContract);
            expect(expiration).to.be.gt(0); // Should have a non-zero expiration timestamp
        });

        it("Should allow oracle to check access permission for subscribed user", async function () {
            // Check if user has access
            const hasAccess = await marketplace.hasAccess(userContract, oracleContract.target);
            expect(hasAccess).to.be.true;
        });

        it("Should fail if user subscribes with incorrect payment", async function () {
            const incorrectPayment = ethers.parseEther("0.05");
            await expect(marketplace.connect(user).subscribe(oracleContract, userContract, { value: incorrectPayment }))
                .to.be.revertedWith("Incorrect payment");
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

    describe("Integration test", function () {
        it("should allow accessible users to view question and answer", async function () {
            const questionText = "What is Ethereum?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));
            const [question, answer] = await oracleContract.connect(user).getQuestion(questionId);
            expect(question).to.equal("What is Ethereum?");
            expect(answer).to.equal("Ethereum is a decentralized platform.");
        });

        it("should allow test accesser to view question and answer", async function () {
            const questionText = "What is Ethereum?";
            const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));
            const [question, answer] = await oracleContract.connect(accessTester).getQuestion(questionId);
            expect(question).to.equal("What is Ethereum?");
            expect(answer).to.equal("Ethereum is a decentralized platform.");
        });
    });
});
