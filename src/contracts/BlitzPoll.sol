// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract BlitzPoll {
    struct Poll {
        uint256 pollId;
        string question;
        string[] options;
        uint256[] voteCounts;
        address creator;
        bool isActive;
        uint256 createdAt;
        uint256 totalVotes;
    }

    uint256 public pollCount;
    
    mapping(uint256 => Poll) public polls;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    
    event PollCreated(
        uint256 indexed pollId,
        address indexed creator,
        string question,
        string[] options,
        uint256 timestamp
    );

    event VoteCast(
        uint256 indexed pollId,
        address indexed voter,
        uint256 optionIndex,
        uint256 newVoteCount,
        uint256 totalVotes,
        uint256 timestamp
    );

    event PollClosed(uint256 indexed pollId, uint256 timestamp);
    
    error PollDoesNotExist();
    error PollNotActive();
    error AlreadyVoted();
    error InvalidOptionIndex();
    error NotPollCreator();
    error EmptyQuestion();
    error InsufficientOptions();
    error TooManyOptions();
    
    modifier pollExists(uint256 _pollId) {
        if (_pollId == 0 || _pollId > pollCount) revert PollDoesNotExist();
        _;
    }

    modifier pollActive(uint256 _pollId) {
        if (!polls[_pollId].isActive) revert PollNotActive();
        _;
    }
    
    function createPoll(
        string calldata _question,
        string[] calldata _options
    ) external returns (uint256) {
        if (bytes(_question).length == 0) revert EmptyQuestion();
        if (_options.length < 2) revert InsufficientOptions();
        if (_options.length > 10) revert TooManyOptions();

        pollCount++;
        uint256 newPollId = pollCount;

        uint256[] memory voteCounts = new uint256[](_options.length);

        Poll storage newPoll = polls[newPollId];
        newPoll.pollId = newPollId;
        newPoll.question = _question;
        newPoll.creator = msg.sender;
        newPoll.isActive = true;
        newPoll.createdAt = block.timestamp;
        newPoll.totalVotes = 0;

        for (uint256 i = 0; i < _options.length; i++) {
            newPoll.options.push(_options[i]);
            newPoll.voteCounts.push(0);
        }

        emit PollCreated(
            newPollId,
            msg.sender,
            _question,
            _options,
            block.timestamp
        );

        return newPollId;
    }

    function vote(
        uint256 _pollId,
        uint256 _optionIndex
    ) external pollExists(_pollId) pollActive(_pollId) {
        Poll storage poll = polls[_pollId];

        if (hasVoted[_pollId][msg.sender]) revert AlreadyVoted();
        
        if (_optionIndex >= poll.options.length) revert InvalidOptionIndex();

        hasVoted[_pollId][msg.sender] = true;
        poll.voteCounts[_optionIndex]++;
        poll.totalVotes++;

        emit VoteCast(
            _pollId,
            msg.sender,
            _optionIndex,
            poll.voteCounts[_optionIndex],
            poll.totalVotes,
            block.timestamp
        );
    }

    function closePoll(uint256 _pollId) external pollExists(_pollId) {
        Poll storage poll = polls[_pollId];
        if (poll.creator != msg.sender) revert NotPollCreator();
        
        poll.isActive = false;
        emit PollClosed(_pollId, block.timestamp);
    }
    
    function getPoll(uint256 _pollId) external view pollExists(_pollId) returns (
        uint256 pollId,
        string memory question,
        string[] memory options,
        uint256[] memory voteCounts,
        address creator,
        bool isActive,
        uint256 createdAt,
        uint256 totalVotes
    ) {
        Poll storage poll = polls[_pollId];
        return (
            poll.pollId,
            poll.question,
            poll.options,
            poll.voteCounts,
            poll.creator,
            poll.isActive,
            poll.createdAt,
            poll.totalVotes
        );
    }

    function getResults(uint256 _pollId) external view pollExists(_pollId) returns (
        string[] memory options,
        uint256[] memory voteCounts,
        uint256 totalVotes
    ) {
        Poll storage poll = polls[_pollId];
        return (poll.options, poll.voteCounts, poll.totalVotes);
    }

    function hasUserVoted(uint256 _pollId, address _voter) external view returns (bool) {
        return hasVoted[_pollId][_voter];
    }

    function getTotalPolls() external view returns (uint256) {
        return pollCount;
    }
}
