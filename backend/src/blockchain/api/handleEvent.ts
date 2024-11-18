import cron from "node-cron";

import { setlog } from "../../utils/setlog";
import {
  getProvider,
  getWalletProvider,
} from "../contracts";
import { blockChainDatas } from "../data-access";
import { formatUnit, parseUnit } from "../../utils/bigmath";
import { networks } from "../../config/config";
import { handleEvent } from "../../utils";

export const blockchainHandler = () => {
  // try {
  //   // token deposits event handler
  //   const handleDeposits = async (tx: any, chainID: number) => {
  //   };

  //   // handler start
  //   const handleStart = async () => {
  //     await blockChainService.createBaseTokensList();

  //     networks.forEach((network: NetworkObject) => {
  //       const DBController = blockChainDatas.BlockNumDB;
  //       const { provider } = getProvider(network.chainID);

  //       handleEvent({
  //         times: 15,
  //         event: "Deposited",
  //         chainID: network.chainID,
  //         provider: provider,
  //         contract: Contract,
  //         handler: handleDeposits,
  //         BlockNumController: DBController,
  //       });
  //     });

  //   };

  //   handleStart();
  // } catch (err) {
  //   setlog("blockChain Handler Error", err.message);
  // }
};
