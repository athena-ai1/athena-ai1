'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, BarChart3, Layers, Sparkles, User, Box, Code } from 'lucide-react';

const ATHENA_LAYERS = [
    {
        id: 'interface',
        title: 'INTERFACE LAYER',
        functions: ['Portfolio Tracking', 'Swap Dashboard'],
        role: 'Intuitive user interface for tracking token holdings, viewing allocation breakdowns, and executing swaps instantly.',
        icon: <Box size={16} />
    },
    {
        id: 'intelligence',
        title: 'INTELLIGENCE LAYER',
        functions: ['AI-Powered Insights', 'Trade Analysis'],
        role: 'Built-in AI assistant powered by Llama 4 that analyzes your trades, suggests optimal strategies, and provides safety warnings.',
        icon: <Sparkles size={16} />
    },
    {
        id: 'aggregation',
        title: 'AGGREGATION LAYER',
        functions: ['Multi-DEX Synthesis', 'Pool Scanning'],
        role: 'Aggregates fragmented liquidity from PancakeSwap, SushiSwap, BiSwap, MDEX, BabySwap, and ApeSwap into a single unified engine.',
        icon: <Layers size={16} />
    },
    {
        id: 'analysis',
        title: 'ANALYSIS LAYER',
        functions: ['Real-Time Analytics', 'Gas Tracking'],
        role: 'Provides live token analytics, gas tracking, price impact calculation, and route visualization before execution.',
        icon: <BarChart3 size={16} />
    },
    {
        id: 'routing',
        title: 'ROUTING LAYER',
        functions: ['Optimal Path Finding', 'Multi-Hop Routes'],
        role: 'Analyzes direct and multi-hop paths across 6+ DEXs to mathematically find the best output amount for every swap.',
        icon: <Zap size={16} />
    },
    {
        id: 'execution',
        title: 'EXECUTION LAYER',
        functions: ['Slippage Guard', 'Transaction Bundling'],
        role: 'Calculates price impact and enforces slippage tolerance to protect against unfavorable trade execution and MEV bots.',
        icon: <Shield size={16} />
    }
];

export default function FeaturesSection() {
    const [hoveredLayer, setHoveredLayer] = useState(null);

    return (
        <section id="features" className="relative py-24 sm:py-32 bg-[#050507] overflow-hidden">
            {/* Dot grid background */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: 'radial-gradient(rgba(255,255,255,0.2) 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                }}
            />

            <div className="max-w-[1200px] mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-24"
                >
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight uppercase">
                        Athena Architecture
                    </h2>
                </motion.div>

                {/* Desktop Layout — 3 Columns */}
                <div className="hidden lg:block">
                    {/* Headers */}
                    <div className="grid grid-cols-12 gap-8 mb-12 text-[10px] font-mono tracking-[0.2em] text-[#666666] uppercase font-bold px-4">
                        <div className="col-span-3 text-right">Core Features & Functions</div>
                        <div className="col-span-6 text-center">Architecture Layer</div>
                        <div className="col-span-3 text-left">Role & Value</div>
                    </div>

                    {/* Layers Container */}
                    <div className="space-y-[1px] relative">
                        {ATHENA_LAYERS.map((layer, index) => {
                            const isHovered = hoveredLayer === layer.id;
                            const isDimmed = hoveredLayer !== null && !isHovered;

                            return (
                                <div
                                    key={layer.id}
                                    className="relative grid grid-cols-12 gap-8 items-center py-4 px-4 transition-all duration-500 ease-out group"
                                    onMouseEnter={() => setHoveredLayer(layer.id)}
                                    onMouseLeave={() => setHoveredLayer(null)}
                                    style={{
                                        opacity: isDimmed ? 0.15 : 1,
                                    }}
                                >
                                    {/* Left Column — Functions */}
                                    <div className="col-span-3 flex flex-col items-end justify-center gap-2 relative">
                                        {layer.functions.map((fn, i) => (
                                            <div key={i} className="flex items-center gap-4 w-full justify-end">
                                                <span className={`text-[#888888] text-xs font-medium whitespace-nowrap transition-colors duration-300 ${isHovered ? 'text-white' : ''}`}>
                                                    {fn}
                                                </span>
                                                {/* Connecting horizontal line */}
                                                <div className={`h-[1px] w-8 transition-colors duration-300 ${isHovered ? 'bg-[#333333]' : 'bg-[#222222]'}`} />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Center Column — The Layer Block */}
                                    <div className="col-span-6 flex justify-center relative">
                                        <div
                                            className="w-full max-w-[420px] rounded-2xl flex items-center justify-center gap-3 py-4 relative transition-all duration-500"
                                            style={{
                                                background: isHovered
                                                    ? 'linear-gradient(180deg, #1A1A22 0%, #111116 100%)'
                                                    : 'linear-gradient(180deg, #111116 0%, #0A0A0E 100%)',
                                                border: isHovered
                                                    ? '1px solid rgba(255,255,255,0.7)'
                                                    : '1px solid rgba(255,255,255,0.08)',
                                                boxShadow: isHovered
                                                    ? '0 0 40px rgba(255,255,255,0.1), 0 4px 20px rgba(0,0,0,0.8)'
                                                    : '0 4px 20px rgba(0,0,0,0.6)',
                                                transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                                                zIndex: isHovered ? 10 : 1,
                                            }}
                                        >
                                            <div className="flex items-center gap-3 px-8">
                                                <div className={`transition-colors duration-300 ${isHovered ? 'text-white' : 'text-[#666666]'}`}>
                                                    {layer.icon}
                                                </div>
                                                <span className={`text-sm tracking-[0.15em] font-bold uppercase transition-colors duration-300 ${isHovered ? 'text-white' : 'text-[#888888]'}`}>
                                                    {layer.title}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Right Column — Description */}
                                    <div className="col-span-3 flex items-center relative">
                                        {/* Connecting horizontal line */}
                                        <div className={`h-[1px] w-8 mr-4 transition-colors duration-300 ${isHovered ? 'bg-[#333333]' : 'bg-[#222222]'}`} />
                                        <p className={`text-xs leading-relaxed transition-colors duration-300 ${isHovered ? 'text-white' : 'text-[#666666]'}`}>
                                            {layer.role}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile / Tablet Layout — Stacked Cards */}
                <div className="lg:hidden space-y-4">
                    {ATHENA_LAYERS.map((layer) => {
                        const isHovered = hoveredLayer === layer.id;
                        const isDimmed = hoveredLayer !== null && !isHovered;

                        return (
                            <div
                                key={layer.id}
                                className="relative rounded-2xl p-6 transition-all duration-500 ease-out"
                                onMouseEnter={() => setHoveredLayer(layer.id)}
                                onMouseLeave={() => setHoveredLayer(null)}
                                style={{
                                    opacity: isDimmed ? 0.3 : 1,
                                    background: isHovered
                                        ? 'linear-gradient(180deg, #1A1A22 0%, #111116 100%)'
                                        : 'linear-gradient(180deg, #111116 0%, #0A0A0E 100%)',
                                    border: isHovered
                                        ? '1px solid rgba(255,255,255,0.5)'
                                        : '1px solid rgba(255,255,255,0.08)',
                                    transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                                }}
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <div className={`${isHovered ? 'text-white' : 'text-[#666666]'}`}>
                                        {layer.icon}
                                    </div>
                                    <span className={`text-sm tracking-[0.1em] font-bold uppercase ${isHovered ? 'text-white' : 'text-[#888888]'}`}>
                                        {layer.title}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div>
                                        <h4 className="text-[10px] font-mono tracking-widest text-[#555555] font-bold mb-3 uppercase">
                                            Functions
                                        </h4>
                                        <ul className="space-y-2">
                                            {layer.functions.map((fn, i) => (
                                                <li key={i} className={`text-xs font-medium flex items-center gap-2 ${isHovered ? 'text-gray-300' : 'text-[#777777]'}`}>
                                                    <div className="w-1 h-1 rounded-full bg-[#444444]" />
                                                    {fn}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] font-mono tracking-widest text-[#555555] font-bold mb-3 uppercase">
                                            Role & Value
                                        </h4>
                                        <p className={`text-xs leading-relaxed ${isHovered ? 'text-gray-300' : 'text-[#666666]'}`}>
                                            {layer.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
