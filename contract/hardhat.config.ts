import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";
dotenv.config();

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.17", // Specify your Solidity compiler version
    settings: {
      optimizer: {
        enabled: true,
        runs: 200, // Optional: Adjust optimizer settings
      },
      evmVersion: "berlin", // Set the exact EVM version here
    },
  },
  networks: {
    hardhat: {
      blockGasLimit: 11000000,
      loggingEnabled: false,
    },
    phronai: {
      url: "https://testnet.phron.ai",
      accounts: [process.env.DEPLOYER_PRIVATE_KEY1 || "", process.env.DEPLOYER_PRIVATE_KEY2 || ""]
    }
  },
};


export default config;
