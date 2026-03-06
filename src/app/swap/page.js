'use client';

import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SwapCard from '@/components/swap/SwapCard';
import TokenSelector from '@/components/swap/TokenSelector';

function SwapBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {/* Grid */}
            <div className="absolute inset-0 grid-bg opacity-40" />

            {/* Central glow */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
                style={{
                    background: 'radial-gradient(ellipse, rgba(92,124,255,0.06) 0%, transparent 60%)',
                }}
            />
        </div>
    );
}

export default function SwapPage() {
    return (
        <div className="min-h-screen flex flex-col relative">
            <SwapBackground />
            <Navbar />
            <TokenSelector />

            <main className="flex-1 relative z-10 flex flex-col items-center justify-center pt-24 pb-16 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-3xl font-bold text-text-primary mb-2">Swap Tokens</h1>
                    <p className="text-sm text-text-muted">Find the best route across BNB Chain liquidity pools.</p>
                </motion.div>

                <SwapCard />
            </main>

            <Footer />
        </div>
    );
}
