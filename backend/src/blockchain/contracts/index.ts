require("dotenv").config();
import { ethers } from "ethers";
import abis from "./contracts/abis.json";
import { networks } from "../../config/config";

export const getProvider = (chainId: number) => {
  const checkNetwork = networks.find(
    (network: NetworkObject) => network.chainID === chainId
  );

  if (checkNetwork) {
    const rpcUrl = checkNetwork.rpcUrl;
    const tempProvider = new ethers.providers.JsonRpcProvider(rpcUrl);

    return { provider: tempProvider, network: checkNetwork };
  }

  return { provider: null, network: null };
};

export const getWalletProvider = (chainId: number) => {
  const { provider, network } = getProvider(chainId);

  const wallet = new ethers.Wallet(process.env.PRIVATEKEY, provider);

  return { provider: wallet, network: network };
};

export const makeErc20Contract = (address: string, provider: any) => {
  return new ethers.Contract(address, abis.ERC20, provider);
};
