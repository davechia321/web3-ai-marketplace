// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "./security/ownable.sol";
import "./security/IAccessController.sol";

contract AIOracle is Ownable {
    struct Question {
        bytes32 id;
        string text;
        string answer;
        uint lastUpdated;
        bool exists;
    }

    mapping(bytes32 => Question) public questions;

    event AccessControllerUpdated(address _accessController);
    event QuestionAdded(bytes32 questionId, string questionText);
    event AnswerUpdated(bytes32 questionId, string newAnswer);

    address public accessController;

    // todo: test purpose variables
    string public name;
    string public description;
    bytes32[] public questionList;

    function getQuestions() public view returns (Question[] memory) {
        Question[] memory result = new Question[](questionList.length);

        for (uint256 i = 0; i < questionList.length; i++) {
            result[i] = questions[questionList[i]];
        }

        return result;
    }

    constructor(string memory _name, string memory _description) {
        name = _name;
        description = _description;
    }

    function setAccessController(address _accessController) external onlyOwner {
        accessController = _accessController;
        emit AccessControllerUpdated(_accessController);
    }

    function addQuestion(
        string memory _text
    ) public onlyOwner returns (bytes32) {
        bytes32 questionId = keccak256(abi.encodePacked(_text));
        require(!questions[questionId].exists, "Question already exists");

        questions[questionId] = Question({
            id: questionId,
            text: _text,
            answer: "",
            lastUpdated: block.timestamp,
            exists: true
        });

        questionList.push(questionId);

        emit QuestionAdded(questionId, _text);
        return questionId;
    }

    function updateAnswer(
        bytes32 _questionId,
        string memory _answer
    ) public onlyOwner {
        require(questions[_questionId].exists, "Question does not exist");

        questions[_questionId].answer = _answer;
        emit AnswerUpdated(_questionId, _answer);
    }

    function getQuestion(
        bytes32 _questionId
    ) public view returns (string memory, string memory, uint) {
        require(
            IAccessController(accessController).checkAccess(msg.sender),
            "Access denied"
        );
        require(questions[_questionId].exists, "Question does not exist");

        return (
            questions[_questionId].text,
            questions[_questionId].answer,
            questions[_questionId].lastUpdated
        );
    }

    function stringToUint(string memory s) public pure returns (uint256) {
        bytes memory b = bytes(s);
        uint256 result = 0;
        for (uint256 i = 0; i < b.length; i++) {
            // Ensure that each character is a valid ASCII number (0-9)
            require(
                b[i] >= 0x30 && b[i] <= 0x39,
                "Invalid character in string"
            );
            // Update result by shifting left and adding the current digit
            result = result * 10 + (uint256(uint8(b[i])) - 48);
        }
        return result;
    }
}
