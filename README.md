# BlitzPoll ⚡ (Monad Testnet)

**BlitzPoll** is a decentralized, real-time polling application built for the Monad Testnet. It combines the speed of Web2 with the security and immutability of Web3.

> 🟢 **Live Demo**: [monad-polls.vercel.app](https://monad-polls.vercel.app/)

![BlitzPoll Demo](https://placehold.co/600x400/blue/white?text=BlitzPoll+Demo)

## 🚀 Features

-   **Instant Voting**: Real-time UI updates powered by optimistic UI patterns.
-   **Monad Testnet Native**: Deployed on Monad Testnet (Chain ID: 10143).
-   **Gas-Efficient**: Smart contracts optimized for Monad's high throughput.
-   **Wallet Integration**: Seamless connection with MetaMask (or any EVM wallet).
-   **Responsive Design**: Beautiful, glassmorphic UI that works on all devices.

## 🛠️ Tech Stack

-   **Frontend**: React, TypeScript, Vite, Tailwind CSS
-   **Blockchain**: Solidity, Ethers.js v6
-   **Network**: Monad Testnet
-   **Storage**: On-Chain (Smart Contract)

## ⛓️ Smart Contract

**Contract Address**: `0x84E11DF6B923fF0a81F2d3B178F793DEBa5B0B81`
**Network**: Monad Testnet

## 📦 Installation

1.  **Clone the repo**
    ```bash
    git clone https://github.com/misraadarsh27/monad-polls.git
    cd monad-polls
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the app**
    ```bash
    npm run dev
    ```

4.  **Connect Wallet**: Ensure your MetaMask is connected to Monad Testnet.

## 📜 Deployment

The smart contract is located in `contracts/BlitzPoll.sol`. To redeploy:
1.  Open [Remix IDE](https://remix.ethereum.org/).
2.  Paste the contract code.
3.  Deploy using "Injected Provider - MetaMask".
4.  Update `src/lib/web3Config.ts` with the new address.

---

**Built for Monad Blitz Hackathon 2024** 💜
