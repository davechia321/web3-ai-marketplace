require("dotenv").config();

export const config = {
  PORT: Number(process.env.PORT),
  DATABASE: process.env.DATABASE,
  debug: process.env.DEBUG === "true" ? true : false,
};

export const networks: NetworkObject[] = [
  {
    chainID: 11155111,
    layer: "layer 1",
    name: "Sepolia",
    nativeToken: "ETH",
    rpcUrl: "https://sepolia.drpc.org", //
    poolAddr: "0xe9E70463D6AeBC3bEa981c162CF10b4F8EE14Cb9",
  },
  {
    chainID: 7744,
    layer: "layer 1",
    name: "PhronAI",
    nativeToken: "PHR",
    rpcUrl: "https://testnet.phron.ai",
    poolAddr: "0xA9D3639063Ecd134eFb88B6146eBfaa63897b17d",
  },
];

export const baseTokensList: TokenObject[] = [
  // Sepolia Testnet
  {
    chainID: 11155111,
    decimal: 18,
    symbol: "ETH",
    name: "ETH",
    token: "0x0000000000000000000000000000000000000000",
    isNative: true,
  },
  {
    chainID: 11155111,
    decimal: 18,
    name: "PHRON",
    symbol: "PHR",
    token: "0x048dECc1B9798B4875e032e6bb705c1193894bD7",
    isNative: false,
  },
  // PHRON chain
  {
    chainID: 7744,
    decimal: 18,
    symbol: "PHR",
    name: "PHRON",
    token: "0x0000000000000000000000000000000000000000",
    isNative: true,
  },
  {
    chainID: 7744,
    decimal: 18,
    name: "WrappedETH",
    symbol: "ETH",
    token: "0x0AeF77260F8aE88a03844bB142D0B1E784f8E9C6",
    isNative: false,
  },
];
