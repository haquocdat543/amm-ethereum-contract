import { ethers } from "ethers";
import { host } from "./constants/api.js";
import { ACCOUNT } from "./constants/account.js";
import { CONTRACT } from "./constants/contract.js";

const provider = new ethers.JsonRpcProvider(host);
const wallet = await provider.getSigner(0);
const tokenContract1 = new ethers.Contract(
  CONTRACT.ADDRESS.token1,
  CONTRACT.ABI.token1,
  wallet
);

const tokenContract2 = new ethers.Contract(
  CONTRACT.ADDRESS.token2,
  CONTRACT.ABI.token2,
  wallet
);

const decimals1 = await tokenContract1.decimals();
const decimals2 = await tokenContract2.decimals();

const factoryContract = new ethers.Contract(
  CONTRACT.ADDRESS.factory,
  CONTRACT.ABI.factory,
  wallet
);

const routerContract = new ethers.Contract(
  CONTRACT.ADDRESS.router,
  CONTRACT.ABI.router,
  wallet
);

async function transfer() {
  const amount1 = ethers.parseUnits("50000", decimals1);
  const amount2 = ethers.parseUnits("50000", decimals2);

  for (let i = 0; i < 20; i++) {
    await (await tokenContract1.transfer(ACCOUNT.ADDRESS[i], amount1)).wait();
  }

  for (let i = 0; i < 20; i++) {
    await (await tokenContract2.transfer(ACCOUNT.ADDRESS[i], amount2)).wait();
  }

  console.log("Transfers done");
}

async function addLiquidity() {
  const amount1 = ethers.parseUnits("5000", decimals1);
  const amount2 = ethers.parseUnits("5000", decimals2);

  await (await tokenContract1.approve(CONTRACT.ADDRESS.router, amount1)).wait();
  await (await tokenContract2.approve(CONTRACT.ADDRESS.router, amount2)).wait();

  await (
    await routerContract.addLiquidity(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      amount1,
      amount2
    )
  ).wait();

  console.log("Liquidity added");
}

async function swap() {
  const amountIn = ethers.parseUnits("100", decimals1);

  await (
    await tokenContract1.approve(CONTRACT.ADDRESS.router, amountIn)
  ).wait();

  await (
    await routerContract.swapExactTokensForTokens(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      amountIn,
      0
    )
  ).wait();

  console.log("Swap done");
}

async function removeLiquidity() {
  const pairAddress = await factoryContract.getPair(
    CONTRACT.ADDRESS.token1,
    CONTRACT.ADDRESS.token2
  );

  const pair = new ethers.Contract(pairAddress, CONTRACT.ABI.pair, wallet);

  const lpBalance = await pair.balanceOf(wallet.address);

  if (lpBalance === 0n) {
    throw new Error("No LP tokens to remove");
  }

  // approve router to spend LP tokens
  await (await pair.approve(CONTRACT.ADDRESS.router, lpBalance)).wait();

  // remove liquidity
  await (
    await routerContract.removeLiquidity(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      lpBalance
    )
  ).wait();

  console.log("Liquidity removed ➖");
}

async function checkBalance() {
  console.log(
    "Token1:",
    ethers.formatUnits(
      await tokenContract1.balanceOf(wallet.address),
      decimals1
    )
  );
  console.log(
    "Token2:",
    ethers.formatUnits(
      await tokenContract2.balanceOf(wallet.address),
      decimals2
    )
  );
}

async function main() {
  await addLiquidity();
  await transfer();
  await swap();
  await removeLiquidity();
  await checkBalance();
}

main().catch(console.error);
