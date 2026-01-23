// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Factory.sol";
import "./Pair.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract Router {
    Factory public factory;

    constructor(address _factory) {
        factory = Factory(_factory);
    }

    function addLiquidity(
        address tokenA,
        address tokenB,
        uint256 amountA,
        uint256 amountB
    ) external {
        address pair = factory.getPair(tokenA, tokenB);
        if (pair == address(0)) {
            pair = factory.createPair(tokenA, tokenB);
        }

        IERC20(tokenA).transferFrom(msg.sender, pair, amountA);
        IERC20(tokenB).transferFrom(msg.sender, pair, amountB);

        Pair(pair).addLiquidity(msg.sender);
    }

    function removeLiquidity(
        address tokenA,
        address tokenB,
        uint256 liquidity
    ) external {
        address pair = factory.getPair(tokenA, tokenB);
        Pair(pair).transferFrom(msg.sender, pair, liquidity);
        Pair(pair).removeLiquidity(liquidity);
    }

    function swapExactTokensForTokens(
        address tokenIn,
        address tokenOut,
        uint256 amountIn,
        uint256 minAmountOut
    ) external {
        address pair = factory.getPair(tokenIn, tokenOut);
        require(pair != address(0), "PAIR_NOT_EXISTS");

        Pair p = Pair(pair);

        IERC20(tokenIn).transferFrom(msg.sender, pair, amountIn);

        (uint112 r0, uint112 r1) = (p.reserve0(), p.reserve1());

        uint256 amountOut;
        if (tokenIn == address(p.token0())) {
            amountOut = getAmountOut(amountIn, r0, r1);
            require(amountOut >= minAmountOut, "SLIPPAGE");
            p.swap(0, amountOut, msg.sender);
        } else {
            amountOut = getAmountOut(amountIn, r1, r0);
            require(amountOut >= minAmountOut, "SLIPPAGE");
            p.swap(amountOut, 0, msg.sender);
        }
    }

    function getAmountOut(
        uint256 amountIn,
        uint256 reserveIn,
        uint256 reserveOut
    ) private pure returns (uint256) {
        uint256 amountInWithFee = amountIn * 997;
        return
            (amountInWithFee * reserveOut) /
            (reserveIn * 1000 + amountInWithFee);
    }
}
