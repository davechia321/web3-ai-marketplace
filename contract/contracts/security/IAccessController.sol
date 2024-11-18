// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

interface IAccessController {
    function checkAccess(address addr) external view returns (bool);
}
