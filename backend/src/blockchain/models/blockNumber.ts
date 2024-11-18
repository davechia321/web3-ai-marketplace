import mongoose from "mongoose";
const Schema = mongoose.Schema;

const blockNumber = new Schema({
  index: Number,
  latestBlock: Number
}, {
  timestamps: true
})


export const BlockNumber = mongoose.model("blocknums", blockNumber);
