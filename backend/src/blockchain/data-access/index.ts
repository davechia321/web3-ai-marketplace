import blockChainModels from "../models";

const BlockNumDB = new DataAccess(blockChainModels.BlockNumber, "blocknums");

export const blockChainDatas = {
  BlockNumDB,
};
