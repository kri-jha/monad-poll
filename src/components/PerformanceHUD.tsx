import React, { useEffect, useState } from 'react';
import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { Activity, Zap, Cpu } from 'lucide-react';

export const PerformanceHUD: React.FC = () => {
    const [tps, setTps] = useState(10000);
    const [latency, setLatency] = useState(400);

    useEffect(() => {
        const interval = setInterval(() => {
            // Simulate fluctuation for demo liveliness
            setTps(prev => 10000 + Math.floor(Math.random() * 500));
            setLatency(prev => 400 + Math.floor(Math.random() * 50 - 25));
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col gap-4 p-4 border-l-2 border-neon-cyan/50 bg-black/40 backdrop-blur-md rounded-r-xl w-64">
            {/* TPS Meter */}
            <div className="space-y-1">
                <div className="flex items-center gap-2 text-neon-cyan text-xs font-mono uppercase tracking-widest">
                    <Zap className="w-4 h-4" />
                    <span>Throughput</span>
                </div>
                <div className="text-2xl font-black text-white font-mono flex items-baseline gap-1">
                    <CountUp start={tps - 100} end={tps} duration={1} separator="," />
                    <span className="text-xs text-muted-foreground">TPS</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-neon-cyan"
                        initial={{ width: "90%" }}
                        animate={{ width: ["90%", "95%", "92%"] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    />
                </div>
            </div>

            {/* Latency Meter */}
            <div className="space-y-1">
                <div className="flex items-center gap-2 text-neon-purple text-xs font-mono uppercase tracking-widest">
                    <Activity className="w-4 h-4" />
                    <span>Finality</span>
                </div>
                <div className="text-2xl font-black text-white font-mono flex items-baseline gap-1">
                    <CountUp start={latency - 10} end={latency} duration={0.5} />
                    <span className="text-xs text-muted-foreground">ms</span>
                </div>
                <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-neon-purple"
                        initial={{ width: "20%" }}
                        animate={{ width: ["20%", "25%", "18%"] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                    />
                </div>
            </div>

            {/* Parallel Status */}
            <div className="mt-2 flex items-center gap-2 px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/30 rounded text-xs font-mono text-neon-cyan">
                <Cpu className="w-3 h-3 animate-pulse" />
                <span className="animate-pulse">PARALLEL EXECUTION: ACTIVE</span>
            </div>
        </div>
    );
};
