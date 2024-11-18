import { ethers } from "ethers";
import addresses from "./contracts/addresses.json"
import AIOracle from "./contracts/AIOracle.json"
import Marketplace from "./contracts/Marketplace.json"

export const getProvider = (rpcUrl) => {
  return new ethers.providers.JsonRpcProvider(rpcUrl);
};
export const getPhronProvider = () => {
  return getProvider("https://testnet.phron.ai")
}


export const marketplaceContract = new ethers.Contract(addresses.marketplace, Marketplace.abi, getPhronProvider());

export const AIOracleContract = {
  getContract: (address) => {
    return new ethers.Contract(address, AIOracle.abi, getPhronProvider());
  },
  deploy: async (signer, name, description) => {
    const factory = new ethers.ContractFactory(AIOracle.abi, AIOracle.bytecode, signer);
    const contract = await factory.deploy(name, description);
    await contract.deployed();
    return contract;
  }
}