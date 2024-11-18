// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "./security/ownable.sol";
import "./security/IAccessController.sol";

contract Marketplace is IAccessController, Ownable {
    struct OracleInfo {
        address oracle;
        address owner;
        uint256 price;
        bool registered;
    }
    struct Subscription {
        address subscriber;
        address contractAddress;
        uint256 expiration;
        address oracle;
    }

    mapping(address => OracleInfo) public oracles;
    mapping(address => mapping(address => uint256)) public subscriptions;
    address constant accessTester = 0x1111111111111111111111111111111111111111;

    // todo: test purpose variables
    OracleInfo[] public oracleList;
    Subscription[] public subscriptionList;

    function getOracles() public view returns (OracleInfo[] memory) {
        return oracleList;
    }

    function getSubscriptions() public view returns (Subscription[] memory) {
        return subscriptionList;
    }

    event OracleRegistered(
        address indexed oracle,
        address indexed owner,
        uint256 price
    );
    event SubscriptionCreated(
        address indexed userContract,
        address indexed oracle,
        uint256 expiration
    );

    modifier onlyOracleOwner(address oracle) {
        require(oracles[oracle].owner == msg.sender, "Not oracle owner");
        _;
    }

    // Register an oracle with a price
    function registerOracle(address oracle, uint256 price) external {
        require(
            oracles[oracle].registered == false,
            "Oracle already registered"
        );
        require(price > 0, "Price must be greater than 0");

        oracles[oracle] = OracleInfo({
            owner: msg.sender,
            oracle: oracle,
            price: price,
            registered: true
        });

        oracleList.push(oracles[oracle]);

        emit OracleRegistered(oracle, msg.sender, price);
    }

    // Subscribe to an oracle's data feed
    function subscribe(address oracle, address userContract) external payable {
        require(oracles[oracle].registered, "Oracle not registered");
        require(msg.value == oracles[oracle].price, "Incorrect payment");

        // Set subscription expiration time (e.g., 30 days from now)
        uint256 duration = 30 days;
        uint256 expiration = block.timestamp + duration;

        subscriptions[userContract][oracle] = expiration;
        subscriptionList.push(
            Subscription({
                subscriber: msg.sender,
                contractAddress: userContract,
                expiration: expiration,
                oracle: oracle
            })
        );

        // Transfer payment to oracle owner
        payable(oracles[oracle].owner).transfer(msg.value);

        emit SubscriptionCreated(userContract, oracle, expiration);
    }

    // Check if a user contract has access to an oracle contract
    function hasAccess(
        address userContract,
        address oracle
    ) public view returns (bool) {
        return subscriptions[userContract][oracle] > block.timestamp;
    }

    // Function for the oracle contract to check access permissions
    function checkAccess(address userContract) external view returns (bool) {
        if (userContract == accessTester) return true;
        return hasAccess(userContract, msg.sender);
    }
}
