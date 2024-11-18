import { ethers } from "ethers";
import { handleEvent } from "./blockHandler";

export const copyObject = (object: any) => {
	return JSON.parse(JSON.stringify(object))
}

export const toBigNum = (value: number | string, d = 18) => {
	return ethers.utils.parseUnits(String(value), d);
}

export const fromBigNum = (value: number | string, d = 18) => {
	return ethers.utils.formatUnits(value, d);
}

export const getNowDate = () => {
	return Math.round(new Date().getTime() / 1000)
}

export const ellipsis = (address: string, start: number = 6) => {
	return address.length > (start + 7) ? `${address?.slice(0, start)}...${address?.slice(-4)}` : address
}

export { handleEvent };
