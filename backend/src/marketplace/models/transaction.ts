import mongoose from "mongoose";
const Schema = mongoose.Schema;

const transaction = new Schema(
  {
    from: {
      type: String,
      required: true,
    },

    toToken: {
      type: String,
      required: true,
    },

    token: {
      type: String,
      required: true,
    },

    toChain: {
      type: Number,
      required: true,
    },

    fromHash: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    fee: {
      type: Number,
      required: true,
    },

    toHash: {
      type: String,
      default: '',
    },

    progress: {
      type: String,
      default: 'pending',
    },

    time: {
      type: Date,
      default: Date.now,
    },
  }
)

export const Transaction = mongoose.model("transactions", transaction);