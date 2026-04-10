import { useState, useCallback } from 'react';
import { useContract } from './useContract';

export interface Poll {
    pollId: number;
    question: string;
    options: string[];
    voteCounts: number[];
    creator: string;
    isActive: boolean;
    createdAt: number;
    totalVotes: number;
}

export const usePolls = () => {
    const { fetchPolls: fetchContractPolls, vote: contractVote, createPoll: contractCreate, getPollById } = useContract();
    const [polls, setPolls] = useState<Poll[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Load hidden polls from localStorage
    const [hiddenPolls, setHiddenPolls] = useState<number[]>(() => {
        try {
            const saved = localStorage.getItem('hiddenPolls');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Failed to parse hidden polls", e);
            return [];
        }
    });

    const fetchPolls = useCallback(async () => {
        setIsLoading(true);
        try {
            const data = await fetchContractPolls();
            setPolls(data);
        } catch (error) {
            console.error("Failed to fetch polls from contract", error);
        } finally {
            setIsLoading(false);
        }
    }, [fetchContractPolls]);

    const hidePoll = (pollId: number) => {
        const newHidden = [...hiddenPolls, pollId];
        setHiddenPolls(newHidden);
        localStorage.setItem('hiddenPolls', JSON.stringify(newHidden));
    };

    const createPoll = async (question: string, options: string[], _creator: string) => {
        // Creator arg is unused as signer determines creator
        return await contractCreate(question, options);
    };

    const vote = async (pollId: number, optionIndex: number, _userId: string) => {
        // UserId unused as signer determines voter
        return await contractVote(pollId, optionIndex);
    };

    const getPoll = async (id: number) => {
        return await getPollById(id);
    };

    // Filter out hidden polls
    const visiblePolls = polls.filter(poll => !hiddenPolls.includes(poll.pollId));

    return {
        polls: visiblePolls,
        isLoading,
        fetchPolls,
        createPoll,
        vote,
        getPoll,
        hidePoll
    };
};
