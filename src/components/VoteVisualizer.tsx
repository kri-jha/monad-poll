import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface VoteVisualizerProps {
    show: boolean;
    onComplete: () => void;
}

export const VoteVisualizer: React.FC<VoteVisualizerProps> = ({ show, onComplete }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(onComplete, 2000);
            return () => clearTimeout(timer);
        }
    }, [show, onComplete]);

    return (
        <AnimatePresence>
            {show && (
                <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center overflow-hidden">
                    {/* Main Pulse Wave */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0.8, borderColor: '#a855f7' }}
                        animate={{ scale: 4, opacity: 0, borderColor: '#06b6d4' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        className="absolute w-64 h-64 rounded-full border-4 shadow-[0_0_50px_rgba(168,85,247,0.6)]"
                    />

                    {/* Secondary Ripple */}
                    <motion.div
                        initial={{ scale: 0, opacity: 0.6 }}
                        animate={{ scale: 5, opacity: 0 }}
                        transition={{ duration: 2, delay: 0.2, ease: "easeOut" }}
                        className="absolute w-48 h-48 rounded-full border-2 border-neon-cyan shadow-[0_0_30px_rgba(6,182,212,0.4)]"
                    />

                    {/* Text Overlay */}
                    <motion.div
                        initial={{ y: 20, opacity: 0, scale: 0.8 }}
                        animate={{ y: 0, opacity: 1, scale: 1.2 }}
                        exit={{ y: -20, opacity: 0, scale: 1.5 }}
                        transition={{ duration: 0.5 }}
                        className="relative z-10 flex flex-col items-center"
                    >
                        <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-white to-neon-cyan drop-shadow-[0_0_15px_rgba(168,85,247,0.8)]">
                            VOTE EXECUTED
                        </h2>
                        <p className="text-neon-cyan font-mono text-lg tracking-widest mt-2">
                // PARALLELIZED ON MONAD ⚡
                        </p>
                    </motion.div>

                    {/* Particle Burst (Top Left) */}
                    <motion.div
                        initial={{ x: -100, y: -100, opacity: 0 }}
                        animate={{ x: -200, y: -200, opacity: [0, 1, 0] }}
                        transition={{ duration: 1 }}
                        className="absolute w-2 h-2 bg-neon-purple rounded-full blur-sm"
                    />
                    {/* Particle Burst (Bottom Right) */}
                    <motion.div
                        initial={{ x: 100, y: 100, opacity: 0 }}
                        animate={{ x: 200, y: 200, opacity: [0, 1, 0] }}
                        transition={{ duration: 1 }}
                        className="absolute w-2 h-2 bg-neon-cyan rounded-full blur-sm"
                    />
                </div>
            )}
        </AnimatePresence>
    );
};
