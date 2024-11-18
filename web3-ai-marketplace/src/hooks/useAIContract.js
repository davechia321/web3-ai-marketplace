import { useEffect, useState } from "react";
import { AIOracleContract } from "../blockchain";
import { ethers } from "ethers";
import { useSigner } from "@thirdweb-dev/react";

const initDetail = {
    name: "",
    description: ""
}
const useAIContract = (address) => {
    const signer = useSigner();
    const [detail, setDetail] = useState(initDetail)
    const [questions, setQuestions] = useState([])
    const [isLoading, setIsLoading] = useState(true);

    const getDetail = async () => {
        try {
            if (!ethers.utils.isAddress(address)) return;
            const AIcontract = AIOracleContract.getContract(address);
            const name = await AIcontract.name();
            const description = await AIcontract.description();
            setDetail({
                name: name,
                description: description
            })
            setIsLoading(false)
        } catch (error) {
            console.log("ueAIContract error", error.message)
            setDetail(initDetail)
            setIsLoading(false)
        }
    }

    const getQuestions = async () => {
        try {
            const AIcontract = AIOracleContract.getContract(address);
            const questions = await AIcontract.getQuestions();
            console.log("questions", questions)
            setQuestions(questions)
        } catch (error) {
            console.log("ueAIContract error", error.message)
            setQuestions([])
        }
    }

    const addQuestion = async (question) => {
        try {
            console.log("addQuestion", question, signer)
            if (!signer) return;
            const AIcontract = AIOracleContract.getContract(address);
            const tx = await AIcontract.connect(signer).addQuestion(question);
            await tx.wait();
            getQuestions()
        } catch (error) {
            console.log("ueAIContract error", error.message)
        }
    }

    const updateAnswer = async (questionId, answer) => {
        try {
            if (!signer) return;
            const AIcontract = AIOracleContract.getContract(address);
            const tx = await AIcontract.connect(signer).updateAnswer(questionId, answer);
            await tx.wait();
            getQuestions()
        } catch (error) {
            console.log("ueAIContract error", error.message)
        }
    }

    useEffect(() => {
        if (!address) return;
        setIsLoading(true);
        getDetail()
        getQuestions()
    }, [address]);

    return {
        isLoading, detail, questions, getQuestions, addQuestion, updateAnswer
    }
}

export default useAIContract;