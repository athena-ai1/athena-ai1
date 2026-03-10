'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaRoute, FaExchangeAlt, FaClock, FaShieldAlt } from 'react-icons/fa';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const sampleRoutes = [
    {
        id: 1,
        from: 'BNB',
        to: 'CAKE',
        path: ['BNB', 'BUSD', 'CAKE'],
        dexes: ['PancakeSwap', 'Biswap'],
        estimatedOutput: '3,428.12 CAKE',
        savings: '+1.2%',
        time: '~0.6s',
        status: 'optimal',
    },
    {
        id: 2,
        from: 'USDT',
        to: 'BNB',
        path: ['USDT', 'BNB'],
        dexes: ['PancakeSwap'],
        estimatedOutput: '1.548 BNB',
        savings: '+0.4%',
        time: '~0.3s',
        status: 'optimal',
    },
    {
        id: 3,
        from: 'ETH',
        to: 'CAKE',
        path: ['ETH', 'BNB', 'BUSD', 'CAKE'],
        dexes: ['SushiSwap', 'PancakeSwap', 'Biswap'],
        estimatedOutput: '5,102.88 CAKE',
        savings: '+2.1%',
        time: '~0.8s',
        status: 'optimal',
    },
    {
        id: 4,
        from: 'BNB',
        to: 'USDT',
        path: ['BNB', 'USDT'],
        dexes: ['MDEX'],
        estimatedOutput: '645.20 USDT',
        savings: '+0.1%',
        time: '~0.2s',
        status: 'optimal',
    },
    {
        id: 5,
        from: 'CAKE',
        to: 'BNB',
        path: ['CAKE', 'BUSD', 'BNB'],
        dexes: ['Biswap', 'ApeSwap'],
        estimatedOutput: '2.912 BNB',
        savings: '+0.9%',
        time: '~0.5s',
        status: 'optimal',
    },
];

const stats = [
    { icon: FaRoute, label: 'Routes Analyzed', value: '12,847', suffix: '+' },
    { icon: FaExchangeAlt, label: 'Swaps Optimized', value: '8,291', suffix: '' },
    { icon: FaClock, label: 'Avg Route Time', value: '0.6', suffix: 's' },
    { icon: FaShieldAlt, label: 'Contracts Verified', value: '4,120', suffix: '+' },
];

function RouteCard({ route, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            className="rounded-[16px] bg-[#111116] border border-[#222] overflow-hidden transition-all duration-300 hover:border-[#333]"
            style={{
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.04), 0 4px 15px rgba(0,0,0,0.4)',
            }}
        >
            {/* Header row */}
            <div className="flex items-center justify-between px-5 py-4 bg-[#15151A] border-b border-[#1A1A22]">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-[8px] bg-[#0A0A0E] border border-[#222] flex items-center justify-center shadow-[inset_0_2px_5px_rgba(0,0,0,0.5)]">
                        <FaRoute className="text-[#888] text-sm" />
                    </div>
                    <div>
                        <span className="text-[14px] font-bold text-[#EAEAEA]">{route.from} → {route.to}</span>
                        <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest mt-0.5">{route.dexes.join(' · ')}</div>
                    </div>
                </div>
                <div className="px-2.5 py-1 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 text-[10px] font-bold font-mono text-[#10B981] uppercase tracking-widest">
                    {route.status}
                </div>
            </div>

            {/* Route Path + Details */}
            <div className="p-5 bg-[#0A0A0E] shadow-[inset_0_4px_10px_rgba(0,0,0,0.5)]">

                {/* Path visualization */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                    {route.path.map((node, i) => (
                        <div key={i} className="flex items-center gap-2">
                            <span className="px-3 py-1.5 rounded-[8px] bg-[#111116] border border-[#1A1A22] text-[12px] font-bold font-mono text-[#EAEAEA] shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),0_2px_4px_rgba(0,0,0,0.3)]">
                                {node}
                            </span>
                            {i < route.path.length - 1 && (
                                <span className="text-[#333] text-xs">→</span>
                            )}
                        </div>
                    ))}
                </div>

                {/* Stats row */}
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest">Output:</span>
                        <span className="text-[12px] font-bold font-mono text-[#EAEAEA]">{route.estimatedOutput}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest">Savings:</span>
                        <span className="text-[12px] font-bold font-mono text-[#10B981]">{route.savings}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-[#555] uppercase tracking-widest">Time:</span>
                        <span className="text-[12px] font-bold font-mono text-[#888]">{route.time}</span>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export default function RoutesPage() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-50px" });

    return (
        <div className="min-h-screen flex flex-col relative bg-[#050507]">
            <Navbar />

            <main ref={sectionRef} className="flex-1 relative z-10 pt-28 pb-16 px-4">

                {/* Page Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12 max-w-2xl mx-auto"
                >
                    <h1 className="text-3xl md:text-4xl font-bold text-[#EAEAEA] tracking-tight mb-4">
                        Routing Intelligence
                    </h1>
                    <p className="text-[#777] text-sm leading-relaxed">
                        Athena's AI engine continuously scans liquidity pools across all major BNB Chain DEXs to find the most efficient path for every trade.
                    </p>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12"
                >
                    {stats.map((stat, i) => (
                        <div key={i} className="rounded-[14px] p-4 bg-[#0A0A0E] border border-[#1A1A22] text-center shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                            <div className="w-9 h-9 rounded-[10px] bg-[#111116] border border-[#222] flex items-center justify-center mx-auto mb-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.03),0_2px_5px_rgba(0,0,0,0.3)]">
                                <stat.icon className="text-[#888] text-sm" />
                            </div>
                            <div className="text-[20px] font-bold font-mono text-[#EAEAEA] mb-1">{stat.value}{stat.suffix}</div>
                            <div className="text-[10px] font-mono text-[#555] uppercase tracking-widest">{stat.label}</div>
                        </div>
                    ))}
                </motion.div>

                {/* Route Cards */}
                <div className="max-w-3xl mx-auto space-y-4">
                    {sampleRoutes.map((route, index) => (
                        <RouteCard key={route.id} route={route} index={index} />
                    ))}
                </div>
            </main>

            <Footer />
        </div>
    );
}
