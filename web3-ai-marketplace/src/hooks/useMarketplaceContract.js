import { useGlobalContext } from "../context";
import { marketplaceContract } from "../blockchain";
import { useSigner } from "@thirdweb-dev/react";
import { ethers } from "ethers";

const useMarketplaceContract = () => {
    const signer = useSigner();
    const [state, { update, updateWithPreviousState }] = useGlobalContext();

    const updateAIContracts = async () => {
        const AIContracts = await marketplaceContract.getOracles();
        console.log("AI Contracts:", AIContracts);
        updateWithPreviousState({ AIContracts });
    }

    const updateSubscriptions = async () => {
        const subscriptions = await marketplaceContract.getSubscriptions();
        console.log("Subscriptions:", subscriptions);
        updateWithPreviousState({ subscriptions });
    }

    const getAIContract = (oracle) => {
        return state.AIContracts.find(AIContract => AIContract.oracle === oracle)
    }

    const subscribe = async (AIContractInfo, userContractAddress) => {
        if (!signer) return;
        if (!ethers.utils.isAddress(userContractAddress)) return;
        const tx = await marketplaceContract.connect(signer).subscribe(AIContractInfo.oracle, userContractAddress, {
            value: AIContractInfo.price
        })
        await tx.wait();
    }

    return {
        AIContracts: state.AIContracts, updateAIContracts, updateSubscriptions, getAIContract, subscribe
    }
}

export default useMarketplaceContract