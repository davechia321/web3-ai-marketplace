const { expect } = require("chai");
const { ethers } = require("hardhat");
const hre = require("hardhat");

const AIOracleInfo = {
  name: "Bitcoin Price Prediction Contract",
  description: "This smart contract leverages AI models to predict future Bitcoin price movements based on historical data, market sentiment, and technical indicators.",
}

describe("AIOracle and AccessController Contract", function () {
  let owner: any, user: any;
  let accessController: any, aiOracle: any;

  before(async function () {
    [owner, user] = await ethers.getSigners();

    accessController = await hre.ethers.deployContract("AccessController");
    aiOracle = await hre.ethers.deployContract("AIOracle", [AIOracleInfo.name, AIOracleInfo.description]);
  });

  describe("AccessController", function () {
    it("should grant and revoke access permissions", async function () {
      await expect(accessController.connect(owner).setAccess(user.address, true))
        .to.emit(accessController, "AccessChanged")
        .withArgs(user.address, true);
      expect(await accessController.checkAccess(user.address)).to.be.true;

      await accessController.connect(owner).setAccess(user.address, false);
      expect(await accessController.checkAccess(user.address)).to.be.false;
    });

    it("should restrict setAccess to only owner", async function () {
      await expect(
        accessController.connect(user).setAccess(user.address, true)
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });
  });

  describe("AIOracle", function () {
    it("should return name and descrition", async function () {
      const name = await aiOracle.name()
      expect(name).to.equal(AIOracleInfo.name);
      const description = await aiOracle.description()
      expect(description).to.equal(AIOracleInfo.description);
    });

    it("should set a accessController by owner", async function () {
      await expect(aiOracle.connect(owner).setAccessController(accessController.target))
        .to.emit(aiOracle, "AccessControllerUpdated")
        .withArgs(accessController.target);
    });

    it("should add a question by owner", async function () {
      const questionText = "What is Ethereum?";
      const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

      await expect(aiOracle.connect(owner).addQuestion(questionText))
        .to.emit(aiOracle, "QuestionAdded")
        .withArgs(questionId, questionText);

      const question = await aiOracle.questions(questionId);
      expect(question.text).to.equal(questionText);
      expect(question.exists).to.be.true;
    });

    it("should update answer by owner", async function () {
      const questionText = "What is Ethereum?";
      const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));
      const answerText = "Ethereum is a decentralized platform.";

      await expect(aiOracle.connect(owner).updateAnswer(questionId, answerText))
        .to.emit(aiOracle, "AnswerUpdated")
        .withArgs(questionId, answerText);

      const question = await aiOracle.questions(questionId);
      expect(question.answer).to.equal(answerText);
    });

    it("should restrict addQuestion and updateAnswer to only owner", async function () {
      const questionText = "What is Solidity?";
      const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

      await expect(
        aiOracle.connect(user).addQuestion(questionText)
      ).to.be.revertedWith("Ownable: caller is not the owner");

      await expect(
        aiOracle.connect(user).updateAnswer(questionId, "Solidity is a programming language.")
      ).to.be.revertedWith("Ownable: caller is not the owner");
    });

    it("should restrict getQuestion to accessible users only", async function () {
      const questionText = "What is Blockchain?";
      const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

      await expect(
        aiOracle.connect(user).getQuestion(questionId)
      ).to.be.revertedWith("Access denied");
    });

    it("should allow accessible users to view question and answer", async function () {
      const questionText = "What is Ethereum?";
      const questionId = ethers.keccak256(ethers.toUtf8Bytes(questionText));

      // Grant access to user
      await accessController.connect(owner).setAccess(user.address, true);

      const [question, answer] = await aiOracle.connect(user).getQuestion(questionId);
      expect(question).to.equal("What is Ethereum?");
      expect(answer).to.equal("Ethereum is a decentralized platform.");
    });

  });

  describe("Utility Function", function () {
    it("should convert string to uint", async function () {
      const numString = "123456";
      const result = await aiOracle.stringToUint(numString);
      expect(result).to.equal(123456);
    });

    it("should revert for invalid string input in stringToUint", async function () {
      const invalidString = "12a456";
      await expect(
        aiOracle.stringToUint(invalidString)
      ).to.be.revertedWith("Invalid character in string");
    });
  });
});
