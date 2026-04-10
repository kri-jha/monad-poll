import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { ethers, BrowserProvider, JsonRpcSigner } from 'ethers';

interface AuthContextType {
    userId: string | null;
    signIn: () => Promise<void>;
    signOut: () => void;
    provider: BrowserProvider | null;
    balance: string | null;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [userId, setUserId] = useState<string | null>(null);
    const [provider, setProvider] = useState<BrowserProvider | null>(null);
    const [balance, setBalance] = useState<string | null>(null);

    const fetchBalance = async (address: string, provider: BrowserProvider) => {
        try {
            const bal = await provider.getBalance(address);
            setBalance(ethers.formatEther(bal));
        } catch (err) {
            console.error("Failed to fetch balance", err);
        }
    };

    useEffect(() => {
        const init = async () => {
            if (window.ethereum) {
                const browserProvider = new ethers.BrowserProvider(window.ethereum);
                setProvider(browserProvider);

                // Listen for account changes
                window.ethereum.on('accountsChanged', (accounts: string[]) => {
                    if (accounts.length > 0) {
                        setUserId(accounts[0]);
                        localStorage.setItem('monad_polls_user', accounts[0]);
                        fetchBalance(accounts[0], browserProvider);
                    } else {
                        signOut();
                    }
                });

                // Auto-connect if allowed
                try {
                    const accounts = await browserProvider.listAccounts();
                    if (accounts.length > 0) {
                        const address = await accounts[0].getAddress();
                        setUserId(address);
                        localStorage.setItem('monad_polls_user', address);
                        fetchBalance(address, browserProvider);
                    }
                } catch (e) {
                    console.error("Auto-connect failed", e);
                }
            }
        };

        init();

        return () => {
            if (window.ethereum) {
                // Cleanup listener if possible
                if (window.ethereum.removeListener) {
                    window.ethereum.removeListener('accountsChanged', () => { });
                }
            }
        }
    }, []);

    // ... (MONAD_CONFIG and switchNetwork remain the same)

    const signIn = async () => {
        if (!provider) {
            if (window.ethereum) {
                const browserProvider = new ethers.BrowserProvider(window.ethereum);
                setProvider(browserProvider);
                try {
                    await browserProvider.send("eth_requestAccounts", []);
                    await switchNetwork(browserProvider); // Force switch
                    const signer = await browserProvider.getSigner();
                    const address = await signer.getAddress();
                    setUserId(address);
                    localStorage.setItem('monad_polls_user', address);
                    fetchBalance(address, browserProvider);
                    toast.success('Wallet connected to Monad');
                } catch (error: any) {
                    console.error(error);
                    toast.error('Failed to connect wallet');
                }
            } else {
                toast.error('Please install a crypto wallet like MetaMask');
                return;
            }
        } else {
            try {
                await provider.send("eth_requestAccounts", []);
                await switchNetwork(provider); // Force switch
                const signer = await provider.getSigner();
                const address = await signer.getAddress();
                setUserId(address);
                localStorage.setItem('monad_polls_user', address);
                fetchBalance(address, provider);
                toast.success('Wallet connected to Monad');
            } catch (error: any) {
                console.error(error);
                toast.error('Connection failed');
            }
        }
    };

    const signOut = () => {
        localStorage.removeItem('monad_polls_user');
        setUserId(null);
        setBalance(null);
        toast.info('Disconnected');
    };

    return (
        <AuthContext.Provider value={{ userId, signIn, signOut, provider, balance }}>
            {children}
        </AuthContext.Provider>
    );
};
