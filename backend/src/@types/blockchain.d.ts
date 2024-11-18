interface BlockNumObject {
  index?: number
  latestBlock?: number
}

interface TokenObject {
  chainID: number
  token: string
  name: string
  symbol: string
  decimal: number
  gasFee?: number
  price?: number
  poolAmount?: number
  isPegged?: Boolean
  isNative?: Boolean
  time?: Date
}

interface TxObject {
  _id?: any
  from: string
  token: string
  toToken: string
  toChain: number
  fromHash: string
  amount: number
  fee?: number
  toHash?: string
  progress?: string
  time?: Date
}