export const styledString = (str, limit = 20) => {
    return str.length > limit ? str.slice(0, limit) + '...' : str
}

export const styledBigInt = (bigNum, decimals = 18) => {
    return Number(bigNum / 10 ** decimals)
}