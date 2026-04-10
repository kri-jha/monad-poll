import { ethers } from 'ethers';

// Extend Window interface for MetaMask
declare global {
  interface Window {
    ethereum?: {
      isMetaMask?: boolean;
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
      on: (event: string, callback: (...args: unknown[]) => void) => void;
      removeListener: (event: string, callback: (...args: unknown[]) => void) => void;
    };
  }
}

// Monad Testnet Configuration
export const MONAD_TESTNET = {
  chainId: 10143,
  chainIdHex: '0x27AF',
  chainName: 'Monad Testnet',
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  rpcUrls: ['https://testnet-rpc.monad.xyz'],
  blockExplorerUrls: ['https://testnet.monadexplorer.com'],
};

// Contract ABI (simplified for frontend use)
export const BLITZPOLL_ABI = [
  "function createPoll(string calldata _question, string[] calldata _options) external returns (uint256)",
  "function vote(uint256 _pollId, uint256 _optionIndex) external",
  "function closePoll(uint256 _pollId) external",
  "function getPoll(uint256 _pollId) external view returns (uint256 pollId, string memory question, string[] memory options, uint256[] memory voteCounts, address creator, bool isActive, uint256 createdAt, uint256 totalVotes)",
  "function getResults(uint256 _pollId) external view returns (string[] memory options, uint256[] memory voteCounts, uint256 totalVotes)",
  "function hasUserVoted(uint256 _pollId, address _voter) external view returns (bool)",
  "function getTotalPolls() external view returns (uint256)",
  "function pollCount() external view returns (uint256)",
  "event PollCreated(uint256 indexed pollId, address indexed creator, string question, string[] options, uint256 timestamp)",
  "event VoteCast(uint256 indexed pollId, address indexed voter, uint256 optionIndex, uint256 newVoteCount, uint256 totalVotes, uint256 timestamp)",
];

// Demo contract address (replace with actual deployed address)
export const CONTRACT_ADDRESS = "0x84E11DF6B923fF0a81F2d3B178F793DEBa5B0B81";

export const getProvider = () => {
  if (typeof window !== 'undefined' && window.ethereum) {
    return new ethers.BrowserProvider(window.ethereum as ethers.Eip1193Provider);
  }
  return null;
};

export const getSigner = async () => {
  const provider = getProvider();
  if (provider) {
    return await provider.getSigner();
  }
  return null;
};

export const getContract = async (signerOrProvider: ethers.Signer | ethers.Provider) => {
  return new ethers.Contract(CONTRACT_ADDRESS, BLITZPOLL_ABI, signerOrProvider);
};

export const switchToMonadTestnet = async () => {
  if (!window.ethereum) throw new Error('MetaMask not installed');

  try {
    await window.ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: MONAD_TESTNET.chainIdHex }],
    });
  } catch (switchError: unknown) {
    // Chain not added, add it
    const error = switchError as { code?: number };
    if (error.code === 4902) {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [
          {
            chainId: MONAD_TESTNET.chainIdHex,
            chainName: MONAD_TESTNET.chainName,
            nativeCurrency: MONAD_TESTNET.nativeCurrency,
            rpcUrls: MONAD_TESTNET.rpcUrls,
            blockExplorerUrls: MONAD_TESTNET.blockExplorerUrls,
          },
        ],
      });
    } else {
      throw switchError;
    }
  }
};

export const formatAddress = (address: string) => {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};
