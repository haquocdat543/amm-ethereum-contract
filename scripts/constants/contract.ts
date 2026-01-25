import { token, pair, factory, router } from "./abi.js";

export const CONTRACT = {
  ADDRESS: {
    token1: "0xe7f1725e7734ce288f8367e1bb143e90bb3f0512",
    token2: "0x9fe46736679d2d9a65f0992f2272de9f3c7fa6e0",
    token3: "0xcf7ed3acca5a467e9e704c703e8d87f634fb0fc9",
    token4: "0xdc64a140aa3e981100a9beca4e685f962f0cf6c9",
    token5: "0x5fc8d32690cc91d4c39d9d3abcbd16989f875707",
    token6: "0x0165878a594ca255338adfa4d48449f69242eb8f",
    factory: "0x5fbdb2315678afecb367f032d93f642f64180aa3",
    router: "0xa513e6e4b8f2a923d98304ec87f64353c4d5c853",
  },
  ABI: {
    token1: token,
    token2: token,
    token3: token,
    token4: token,
    token5: token,
    token6: token,
    pair: pair,
    factory: factory,
    router: router,
  },
};
