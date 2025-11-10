// SPDX-License-Identifier: GPL-3.0
pragma solidity ^0.8.10;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract TokenEspera is ERC20 {
    address public admin;

    constructor() ERC20("Token Espera", "TESP") {
        admin = msg.sender;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "No autorizado (admin)");
        _;
    }

    function mint(address to, uint256 amount) external onlyAdmin {
        _mint(to, amount);
    }

    // Permitir que el contrato de lista espera (o admin) mueva tokens directamente
    function transferFrom(address from, address to, uint256 amount)
        public
        override
        onlyAdmin
        returns (bool)
    {
        _transfer(from, to, amount);
        return true;
    }

    function passAdmin(address _admin) public onlyAdmin {
        admin = _admin;
    }
}
