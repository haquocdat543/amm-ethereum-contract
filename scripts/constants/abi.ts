export const token = [
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function transfer(address to, uint256 amount) external returns (bool)",
  "function balanceOf(address owner) external view returns (uint256)",
  "function decimals() external view returns (uint8)",
];

export const pair = [
  "function addLiquidity(address) returns (uint256)",
  "function removeLiquidity(address) returns (uint256,uint256)",
  "function swap(uint256,uint256,address)",
  "function reserve0() view returns (uint112)",
  "function reserve1() view returns (uint112)",
  "function token0() view returns (address)",
  "function token1() view returns (address)",
  "function balanceOf(address) view returns (uint256)",
  "function totalSupply() view returns (uint256)",
  "function approve(address,uint256)",
];

export const factory = [
  "function getPair(address,address) view returns (address)",
  "function createPair(address,address) returns (address)",
];

export const router = [
  "function addLiquidity(address,address,uint256,uint256)",
  "function removeLiquidity(address,address,uint256)",
  "function swapExactTokensForTokens(address,address,uint256,uint256)",
];
