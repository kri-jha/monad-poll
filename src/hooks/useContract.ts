import { useState, useCallback } from 'react';
import { getContract, getProvider, getSigner } from '../lib/web3Config';
import { toast } from 'sonner';
import { ethers, JsonRpcProvider } from 'ethers';

export interface PollData {
    pollId: number;
    question: string;
    options: string[];
    voteCounts: number[];
    creator: string;
    isActive: boolean;
    createdAt: number;
    totalVotes: number;
}

const MONAD_RPC = "https://testnet-rpc.monad.xyz";

export const useContract = () => {
    const [loading, setLoading] = useState(false);

    const getReadOnlyContract = async () => {
        const provider = getProvider() || new JsonRpcProvider(MONAD_RPC);
        return getContract(provider);
    };

    const fetchPolls = useCallback(async (): Promise<PollData[]> => {
        setLoading(true);
        try {
            const contract = await getReadOnlyContract();
            const count = await contract.pollCount();
            const totalPolls = Number(count);

            const polls: PollData[] = [];

            // Reverse loop to show newest first
            for (let i = totalPolls; i >= 1; i--) {
                const data = await contract.getPoll(i);
                polls.push({
                    pollId: Number(data.pollId),
                    question: data.question,
                    options: [...data.options], // Clone array
                    voteCounts: data.voteCounts.map((v: bigint) => Number(v)),
                    creator: data.creator,
                    isActive: data.isActive,
                    createdAt: Number(data.createdAt),
                    totalVotes: Number(data.totalVotes)
                });
            }
            return polls;
        } catch (error) {
            console.error("Error fetching polls:", error);
            // toast.error("Failed to load polls");
            return [];
        } finally {
            setLoading(false);
        }
    }, []);

    const getPollById = useCallback(async (id: number): Promise<PollData | null> => {
        setLoading(true);
        try {
            const contract = await getReadOnlyContract();
            const data = await contract.getPoll(id);
            return {
                pollId: Number(data.pollId),
                question: data.question,
                options: [...data.options],
                voteCounts: data.voteCounts.map((v: bigint) => Number(v)),
                creator: data.creator,
                isActive: data.isActive,
                createdAt: Number(data.createdAt),
                totalVotes: Number(data.totalVotes)
            };
        } catch (error) {
            console.error(`Error fetching poll ${id}:`, error);
            return null;
        } finally {
            setLoading(false);
        }
    }, []);

    const vote = async (pollId: number, optionIndex: number): Promise<boolean> => {
        setLoading(true);
        try {
            const signer = await getSigner();
            if (!signer) {
                toast.error("Please connect your wallet to vote");
                return false;
            }

            const contract = await getContract(signer);
            const tx = await contract.vote(pollId, optionIndex);
            console.log("Vote tx:", tx.hash);
            toast.info("Vote submitted... waiting for confirmation");

            await tx.wait();
            toast.success("Vote cast successfully!");
            return true;
        } catch (error: any) {
            console.error("Vote error:", error);
            // Handle specific errors from contract if possible
            if (error.message.includes("AlreadyVoted")) {
                toast.error("You have already voted on this poll");
            } else {
                toast.error("Failed to cast vote. See console for details.");
            }
            return false;
        } finally {
            setLoading(false);
        }
    };

    // Stub for future implementation or if called by CreatePoll
    const createPoll = async (question: string, options: string[]): Promise<number | null> => {
        setLoading(true);
        try {
            const signer = await getSigner();
            if (!signer) {
                toast.error("Please connect your wallet to create a poll");
                return null;
            }
            const contract = await getContract(signer);
            const tx = await contract.createPoll(question, options);
            toast.info("Creation submitted... waiting for confirmation");

            const receipt = await tx.wait();
            // In a real app we'd parse logs to get ID, but for now just success
            toast.success("Poll created successfully!");
            return 1; // Return dummy or parse log
        } catch (error) {
            console.error("Create poll error:", error);
            toast.error("Failed to create poll");
            return null;
        } finally {
            setLoading(false);
        }
    }

    return {
        fetchPolls,
        getPollById,
        vote,
        createPoll,
        loading
    };
};
