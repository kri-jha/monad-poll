import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getContract, getProvider } from '../lib/web3Config';
import { Card, CardContent } from "@/components/ui/card";
import { Users, Activity, Zap } from 'lucide-react';
import { JsonRpcProvider } from 'ethers';

const MONAD_RPC = "https://testnet-rpc.monad.xyz";

export default function StatsCard() {
    const { t } = useTranslation();
    const [stats, setStats] = useState({ totalPolls: 0, totalVotes: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Use a read-only provider for stats if wallet not connected
                const provider = getProvider() || new JsonRpcProvider(MONAD_RPC);
                const contract = await getContract(provider);
                const count = await contract.pollCount();
                const totalPolls = Number(count);

                let totalVotes = 0;
                // Fetch all polls in parallel to sum votes
                // Limiting to last 50 to avoid RPC overload if it grows too big
                // In a real indexer this would be a single query.
                const promises = [];
                for (let i = 1; i <= totalPolls; i++) {
                    promises.push(contract.getResults(i));
                }

                const results = await Promise.all(promises);
                results.forEach(res => {
                    // res[2] is totalVotes for that poll
                    totalVotes += Number(res[2]);
                });

                setStats({ totalPolls, totalVotes });
            } catch (error) {
                console.error("Failed to fetch stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-4xl">
            {/* Total Polls */}
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-white transform hover:scale-105 transition-all duration-300">
                <CardContent className="flex items-center p-6 space-x-4">
                    <div className="p-3 bg-blue-500/20 rounded-full text-blue-400">
                        <Activity className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{t('stats.totalPolls')}</p>
                        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
                            {loading ? "..." : stats.totalPolls}
                        </h3>
                    </div>
                </CardContent>
            </Card>

            {/* Total Votes */}
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-white transform hover:scale-105 transition-all duration-300">
                <CardContent className="flex items-center p-6 space-x-4">
                    <div className="p-3 bg-purple-500/20 rounded-full text-purple-400">
                        <Users className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{t('stats.totalVotes')}</p>
                        <h3 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-300">
                            {loading ? "..." : stats.totalVotes}
                        </h3>
                    </div>
                </CardContent>
            </Card>

            {/* Network Status */}
            <Card className="bg-white/5 backdrop-blur-lg border-white/10 text-white transform hover:scale-105 transition-all duration-300">
                <CardContent className="flex items-center p-6 space-x-4">
                    <div className="p-3 bg-amber-500/20 rounded-full text-amber-400">
                        <Zap className="w-8 h-8" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">Network</p>
                        <h3 className="text-lg font-bold text-amber-300 flex items-center gap-2">
                            MONAD Testnet
                            <span className="relative flex h-3 w-3">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                            </span>
                        </h3>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
