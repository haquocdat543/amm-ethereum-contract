import { ethers } from "ethers";
// import hre from "hardhat";

const host = "http://127.0.0.1:8545";

async function main() {
  // Hardhat network provider
  const provider = new ethers.JsonRpcProvider(host);

  const block_number = await provider.send("eth_blockNumber", []);
  console.log(`BLOCK-NUMBER {${block_number}}`);

  const accounts = await provider.send("eth_accounts", []);

  console.log("ACCOUNTS");
  for (const addr of accounts) {
    console.log(addr);
  }
}

main().catch(console.error);
