import mongoose from "mongoose";
const Schema = mongoose.Schema;

const tokenInfo = new Schema({
  chainID: {
    type: Number,
    required: true,
  },

  token: {
    type: String,
    required: true,
  },

  name: {
    type: String,
    required: true,
  },

  symbol: {
    type: String,
    required: true,
  },

  decimal: {
    type: Number,
    require: true,
  },

  gasFee: {
    type: Number,
    default: 0,
  },

  price: {
    type: Number,
    default: 0,
  },

  poolAmount: {
    type: Number,
    default: 0,
  },

  isPegged: {
    type: Boolean,
    default: false,
  },

  isNative: {
    type: Boolean,
    default: false,
  },

  time: {
    type: Date,
    default: Date.now,
  },
});

export const TokenInfo = mongoose.model("tokeninfos", tokenInfo);
