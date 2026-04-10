import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { getProvider, switchToMonadTestnet } from '@/lib/web3Config';
import { ethers } from 'ethers';
import BlitzPollArtifact from '@/utils/BlitzPollArtifact.json';
import { Check, Copy, Rocket, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';

const AdminDeploy = () => {
    const [address, setAddress] = useState<string>('');
    const [isDeploying, setIsDeploying] = useState(false);
    const [step, setStep] = useState<number>(0);

    const deployContract = async () => {
        try {
            setIsDeploying(true);
            setStep(1); // Connecting

            const provider = new ethers.BrowserProvider(window.ethereum);
            await provider.send("eth_requestAccounts", []);
            setStep(2); // Network check

            const network = await provider.getNetwork();
            if (network.chainId !== 10143n) { // Monad Testnet Chain ID
                toast.error("Please switch to Monad Testnet");
                await switchToMonadTestnet();
            }

            setStep(3); // Deploying

            const signer = await provider.getSigner();
            const factory = new ethers.ContractFactory(
                BlitzPollArtifact.abi,
                BlitzPollArtifact.bytecode,
                signer
            );

            toast.info("Please confirm the deployment transaction in your wallet");
            // Deploy without arguments
            const contract = await factory.deploy({ gasLimit: 3000000 });

            setStep(4); // Waiting for confirmation
            toast.info("Deploying... this might take a few seconds");

            await contract.waitForDeployment();
            const deployedAddress = await contract.getAddress();

            setAddress(deployedAddress);
            setStep(5); // Success
            toast.success("Contract deployed successfully!");

        } catch (error: any) {
            console.error(error);
            toast.error("Deployment failed: " + (error.message || "Unknown error"));
            setStep(0);
        } finally {
            setIsDeploying(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(address);
        toast.success("Address copied!");
    };

    return (
        <div className="min-h-screen pt-24 px-4 flex items-center justify-center bg-black">
            <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

            <Card className="w-full max-w-lg relative z-10 border-neon-purple/20 bg-black/80 backdrop-blur-xl">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-purple to-neon-blue flex items-center gap-2">
                        <Rocket className="w-6 h-6 text-neon-purple" />
                        Monad Deployer
                    </CardTitle>
                    <CardDescription>
                        One-click deployment for BlitzPoll Smart Contract
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">

                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-muted-foreground mb-2">
                            <span>Status</span>
                            <span className={step >= 5 ? "text-green-500 font-bold" : "text-neon-blue"}>
                                {step === 0 && "Ready"}
                                {step === 1 && "Connecting Wallet..."}
                                {step === 2 && "Checking Network..."}
                                {step === 3 && "Initiating Deployment..."}
                                {step === 4 && "Waiting for Confirmation..."}
                                {step === 5 && "Deployed!"}
                            </span>
                        </div>

                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                            <div
                                className="bg-gradient-to-r from-neon-purple to-neon-blue h-full transition-all duration-500 ease-in-out"
                                style={{ width: `${(step / 5) * 100}%` }}
                            />
                        </div>
                    </div>

                    {!address ? (
                        <Button
                            size="lg"
                            className="w-full font-bold text-lg relative overflow-hidden group"
                            variant="gradient"
                            onClick={deployContract}
                            disabled={isDeploying}
                        >
                            {isDeploying ? (
                                <span className="flex items-center gap-2">
                                    <UploadCloud className="w-5 h-5 animate-bounce" /> Processing...
                                </span>
                            ) : (
                                "Deploy Contract Now 🚀"
                            )}
                        </Button>
                    ) : (
                        <div className="space-y-4 animate-in fade-in zoom-in duration-500">
                            <div className="p-4 rounded-lg bg-neon-purple/10 border border-neon-purple/30 text-center">
                                <p className="text-sm text-muted-foreground mb-1">New Contract Address</p>
                                <div className="font-mono text-xl font-bold text-neon-purple break-all">
                                    {address}
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                className="w-full border-neon-purple/50 hover:bg-neon-purple/20"
                                onClick={copyToClipboard}
                            >
                                <Copy className="w-4 h-4 mr-2" /> Copy Address
                            </Button>

                            <div className="text-xs text-center text-muted-foreground mt-4">
                                ⚠️ Don't forget to update src/lib/web3Config.ts with this address!
                            </div>
                        </div>
                    )}

                </CardContent>
            </Card>
        </div>
    );
};

export default AdminDeploy;
