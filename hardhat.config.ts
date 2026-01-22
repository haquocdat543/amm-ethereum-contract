import { defineConfig } from "hardhat/config";

import "@nomicfoundation/hardhat-ethers";
import hardhatIgnition from "@nomicfoundation/hardhat-ignition";

export default defineConfig({
  plugins: [hardhatIgnition],
  solidity: {
    version: "0.8.28",
  },
});
