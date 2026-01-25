import { ethers, Wallet, NonceManager } from "ethers";
import { host } from "./constants/api.js";
import { ACCOUNT } from "./constants/account.js";
import { CONTRACT } from "./constants/contract.js";

/* -------------------------------------------------------------------------- */
/*                                   SETUP                                    */
/* -------------------------------------------------------------------------- */

const provider = new ethers.JsonRpcProvider(host);

const wallet_1 = new NonceManager(new Wallet(ACCOUNT.PRIVKEY[0], provider));
const wallet_2 = new NonceManager(new Wallet(ACCOUNT.PRIVKEY[1], provider));

// cache addresses ONCE (important)
const wallet1Address = await wallet_1.getAddress();
const wallet2Address = await wallet_2.getAddress();

/* -------------------------------------------------------------------------- */
/*                                CONTRACTS                                   */
/* -------------------------------------------------------------------------- */

const tokenContract_1_1 = new ethers.Contract(
  CONTRACT.ADDRESS.token1,
  CONTRACT.ABI.token1,
  wallet_1,
);

const tokenContract_1_2 = new ethers.Contract(
  CONTRACT.ADDRESS.token1,
  CONTRACT.ABI.token1,
  wallet_2,
);

const tokenContract_2_1 = new ethers.Contract(
  CONTRACT.ADDRESS.token2,
  CONTRACT.ABI.token2,
  wallet_1,
);

const tokenContract_2_2 = new ethers.Contract(
  CONTRACT.ADDRESS.token2,
  CONTRACT.ABI.token2,
  wallet_2,
);

const factoryContract_1 = new ethers.Contract(
  CONTRACT.ADDRESS.factory,
  CONTRACT.ABI.factory,
  wallet_1,
);

const routerContract_1 = new ethers.Contract(
  CONTRACT.ADDRESS.router,
  CONTRACT.ABI.router,
  wallet_1,
);

const routerContract_2 = new ethers.Contract(
  CONTRACT.ADDRESS.router,
  CONTRACT.ABI.router,
  wallet_2,
);

/* -------------------------------------------------------------------------- */
/*                                  DECIMALS                                  */
/* -------------------------------------------------------------------------- */

const decimals1 = await tokenContract_1_1.decimals();
const decimals2 = await tokenContract_2_1.decimals();

/* -------------------------------------------------------------------------- */
/*                                  ACTIONS                                   */
/* -------------------------------------------------------------------------- */

async function transfer() {
  const amount1 = ethers.parseUnits("50000", decimals1);
  const amount2 = ethers.parseUnits("50000", decimals2);

  for (let i = 1; i < 20; i++) {
    await (
      await tokenContract_1_1.transfer(ACCOUNT.ADDRESS[i], amount1)
    ).wait();
  }

  for (let i = 1; i < 20; i++) {
    await (
      await tokenContract_2_1.transfer(ACCOUNT.ADDRESS[i], amount2)
    ).wait();
  }

  console.log("Transfers done");
}

async function addLiquidity() {
  const amount1 = ethers.parseUnits("5000", decimals1);
  const amount2 = ethers.parseUnits("5000", decimals2);

  await (
    await tokenContract_1_1.approve(CONTRACT.ADDRESS.router, amount1)
  ).wait();
  await (
    await tokenContract_2_1.approve(CONTRACT.ADDRESS.router, amount2)
  ).wait();

  await (
    await routerContract_1.addLiquidity(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      amount1,
      amount2,
    )
  ).wait();

  console.log("Liquidity added");
}

async function swap() {
  const amountIn = ethers.parseUnits("100", decimals1);

  await (
    await tokenContract_1_2.approve(CONTRACT.ADDRESS.router, amountIn)
  ).wait();

  await (
    await routerContract_2.swapExactTokensForTokens(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      amountIn,
      0,
    )
  ).wait();

  console.log("Swap done");
}

async function removeLiquidity() {
  const pairAddress = await factoryContract_1.getPair(
    CONTRACT.ADDRESS.token1,
    CONTRACT.ADDRESS.token2,
  );

  const pair = new ethers.Contract(pairAddress, CONTRACT.ABI.pair, wallet_1);

  const lpBalance = await pair.balanceOf(wallet1Address);

  if (lpBalance === 0n) {
    throw new Error("No LP tokens to remove");
  }

  await (await pair.approve(CONTRACT.ADDRESS.router, lpBalance)).wait();

  await (
    await routerContract_1.removeLiquidity(
      CONTRACT.ADDRESS.token1,
      CONTRACT.ADDRESS.token2,
      lpBalance,
    )
  ).wait();

  console.log("Liquidity removed");
}

async function checkBalance() {
  console.log(
    "Token1 @ Account 1:",
    ethers.formatUnits(
      await tokenContract_1_1.balanceOf(wallet1Address),
      decimals1,
    ),
  );

  console.log(
    "Token2 @ Account 1:",
    ethers.formatUnits(
      await tokenContract_2_1.balanceOf(wallet1Address),
      decimals2,
    ),
  );

  console.log(
    "Token1 @ Account 2:",
    ethers.formatUnits(
      await tokenContract_1_2.balanceOf(wallet2Address),
      decimals1,
    ),
  );

  console.log(
    "Token2 @ Account 2:",
    ethers.formatUnits(
      await tokenContract_2_2.balanceOf(wallet2Address),
      decimals2,
    ),
  );
}

/* -------------------------------------------------------------------------- */
/*                                   MAIN                                     */
/* -------------------------------------------------------------------------- */

async function main() {
  await transfer();
  await addLiquidity();
  await swap();
  await removeLiquidity();
  await checkBalance();
}

main().catch(console.error);
