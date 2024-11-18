// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./ownable.sol";
import "./IAccessController.sol";

contract AccessController is Ownable, IAccessController {
    mapping(address => bool) private _permissions;
    event AccessChanged(address indexed addr, bool hasAccess);

    function setAccess(address addr, bool hasAccess) external onlyOwner {
        _permissions[addr] = hasAccess;
        emit AccessChanged(addr, hasAccess);
    }

    function checkAccess(address addr) external view returns (bool) {
        return _permissions[addr];
    }
}
