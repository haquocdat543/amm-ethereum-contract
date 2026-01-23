import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("Tokens", (m) => {
  const token1 = m.contract(
    "Token",
    [
      m.getParameter("token1Name", "Token1"),
      m.getParameter("token1Symbol", "TK1"),
      m.getParameter("token1InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token1" },
  );

  const token2 = m.contract(
    "Token",
    [
      m.getParameter("token2Name", "Token2"),
      m.getParameter("token2Symbol", "TK2"),
      m.getParameter("token2InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token2" },
  );

  const token3 = m.contract(
    "Token",
    [
      m.getParameter("token3Name", "Token3"),
      m.getParameter("token3Symbol", "TK3"),
      m.getParameter("token3InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token3" },
  );

  const token4 = m.contract(
    "Token",
    [
      m.getParameter("token4Name", "Token4"),
      m.getParameter("token4Symbol", "TK4"),
      m.getParameter("token4InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token4" },
  );

  const token5 = m.contract(
    "Token",
    [
      m.getParameter("token5Name", "Token5"),
      m.getParameter("token5Symbol", "TK5"),
      m.getParameter("token5InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token5" },
  );

  const token6 = m.contract(
    "Token",
    [
      m.getParameter("token6Name", "Token6"),
      m.getParameter("token6Symbol", "TK6"),
      m.getParameter("token6InitialSupply", 1_000_000n * 10n ** 18n),
    ],
    { id: "Token6" },
  );

  const factory = m.contract("Factory", []);

  const router = m.contract("Router", [factory]);

  return { token1, token2, token3, token4, token5, token6, factory, router };
});
