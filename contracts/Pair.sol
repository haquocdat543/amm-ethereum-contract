// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Pair is ERC20 {
    IERC20 public token0;
    IERC20 public token1;

    uint112 public reserve0;
    uint112 public reserve1;

    constructor(
        address _token0,
        address _token1
    ) ERC20("Liquidity Provider Token", "LPT") {
        token0 = IERC20(_token0);
        token1 = IERC20(_token1);
    }

    function _update(uint256 balance0, uint256 balance1) private {
        reserve0 = uint112(balance0);
        reserve1 = uint112(balance1);
    }

    /* ========== LIQUIDITY ========== */

    function addLiquidity(address to) external returns (uint liquidity) {
        uint balance0 = IERC20(token0).balanceOf(address(this));
        uint balance1 = IERC20(token1).balanceOf(address(this));

        uint amount0 = balance0 - reserve0;
        uint amount1 = balance1 - reserve1;

        if (totalSupply() == 0) {
            liquidity = sqrt(amount0 * amount1);
        } else {
            liquidity = min(
                (amount0 * totalSupply()) / reserve0,
                (amount1 * totalSupply()) / reserve1
            );
        }

        _mint(to, liquidity);
        _update(balance0, balance1);
    }

    function removeLiquidity(uint256 liquidity) external {
        require(liquidity > 0, "ZERO_LIQUIDITY");
        require(totalSupply() > 0, "NO_LP_SUPPLY");
        require(reserve0 > 0 && reserve1 > 0, "NO_RESERVES");

        uint256 amount0 = (liquidity * reserve0) / totalSupply();
        uint256 amount1 = (liquidity * reserve1) / totalSupply();

        _burn(address(this), liquidity);

        require(
            IERC20(token0).transfer(msg.sender, amount0),
            "T0_TRANSFER_FAIL"
        );
        require(
            IERC20(token1).transfer(msg.sender, amount1),
            "T1_TRANSFER_FAIL"
        );

        reserve0 -= uint112(amount0);
        reserve1 -= uint112(amount1);
    }

    /* ========== SWAP ========== */

    function swap(uint256 amount0Out, uint256 amount1Out, address to) external {
        require(amount0Out > 0 || amount1Out > 0, "INVALID_OUTPUT");
        require(amount0Out < reserve0 && amount1Out < reserve1, "LIQUIDITY");

        if (amount0Out > 0) token0.transfer(to, amount0Out);
        if (amount1Out > 0) token1.transfer(to, amount1Out);

        uint256 balance0 = token0.balanceOf(address(this));
        uint256 balance1 = token1.balanceOf(address(this));

        uint256 amount0In = balance0 > reserve0 - amount0Out
            ? balance0 - (reserve0 - amount0Out)
            : 0;

        uint256 amount1In = balance1 > reserve1 - amount1Out
            ? balance1 - (reserve1 - amount1Out)
            : 0;

        require(amount0In > 0 || amount1In > 0, "INSUFFICIENT_INPUT");

        // 0.3% fee
        uint256 balance0Adjusted = (balance0 * 1000) - (amount0In * 3);
        uint256 balance1Adjusted = (balance1 * 1000) - (amount1In * 3);

        require(
            balance0Adjusted * balance1Adjusted >=
                uint256(reserve0) * reserve1 * 1000 * 1000,
            "K"
        );

        _update(balance0, balance1);
    }

    /* ========== HELPERS ========== */

    function min(uint256 x, uint256 y) private pure returns (uint256) {
        return x < y ? x : y;
    }

    function sqrt(uint256 y) private pure returns (uint256 z) {
        if (y > 3) {
            z = y;
            uint256 x = y / 2 + 1;
            while (x < z) {
                z = x;
                x = (y / x + x) / 2;
            }
        } else if (y != 0) {
            z = 1;
        }
    }
}
