'use client';

import { useState } from 'react';
import { useAccount, useConnect, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, ChevronDown, LogOut, Zap, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
    const { address, isConnected } = useAccount();
    const { connect } = useConnect();
    const { disconnect } = useDisconnect();
    const [menuOpen, setMenuOpen] = useState(false);

    const truncatedAddress = address
        ? `${address.slice(0, 6)}...${address.slice(-4)}`
        : '';

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-50"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4">
                <div className="glass rounded-2xl px-6 py-3 flex items-center justify-between"
                    style={{
                        boxShadow: '0 4px 30px rgba(0,0,0,0.3), 0 1px 0 rgba(255,255,255,0.03) inset',
                    }}
                >
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="relative w-9 h-9 rounded-xl flex items-center justify-center"
                            style={{
                                background: 'linear-gradient(135deg, #5C7CFF, #00E0FF)',
                                boxShadow: '0 0 20px rgba(92,124,255,0.3)',
                            }}
                        >
                            <Zap size={18} className="text-white" strokeWidth={2.5} />
                        </div>
                        <span className="text-lg font-bold tracking-tight text-text-primary">
                            Athena
                        </span>
                        <span className="hidden sm:inline text-xs font-mono px-2 py-0.5 rounded-md"
                            style={{
                                background: 'rgba(92,124,255,0.1)',
                                color: '#5C7CFF',
                                border: '1px solid rgba(92,124,255,0.2)',
                            }}
                        >
                            PROTOCOL
                        </span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center gap-1">
                        <Link
                            href="/swap"
                            className="px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary transition-colors hover:bg-white/[0.03]"
                        >
                            Swap
                        </Link>
                        {['Routes', 'Analytics'].map((item) => (
                            <button
                                key={item}
                                className="px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary transition-colors hover:bg-white/[0.03]"
                            >
                                {item}
                            </button>
                        ))}
                    </div>

                    {/* Wallet */}
                    <div className="relative">
                        {isConnected ? (
                            <div>
                                <button
                                    onClick={() => setMenuOpen(!menuOpen)}
                                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono font-medium transition-all"
                                    style={{
                                        background: 'rgba(92,124,255,0.1)',
                                        border: '1px solid rgba(92,124,255,0.2)',
                                        color: '#B4B8C3',
                                    }}
                                >
                                    <div className="w-2 h-2 rounded-full bg-success"
                                        style={{ boxShadow: '0 0 8px rgba(0,214,143,0.5)' }}
                                    />
                                    {truncatedAddress}
                                    <ChevronDown size={14} className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {menuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 8, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 8, scale: 0.95 }}
                                            transition={{ duration: 0.15 }}
                                            className="absolute right-0 mt-2 w-56 skeu-panel p-2"
                                        >
                                            <a
                                                href={`https://bscscan.com/address/${address}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-white/[0.03] transition-colors"
                                            >
                                                <ExternalLink size={14} />
                                                View on BscScan
                                            </a>
                                            <button
                                                onClick={() => { disconnect(); setMenuOpen(false); }}
                                                className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm text-error hover:bg-white/[0.03] transition-colors"
                                            >
                                                <LogOut size={14} />
                                                Disconnect
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <button
                                onClick={() => connect({ connector: injected() })}
                                className="glow-btn flex items-center gap-2 px-5 py-2.5 text-sm"
                            >
                                <Wallet size={16} />
                                <span className="hidden sm:inline">Connect Wallet</span>
                                <span className="sm:hidden">Connect</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
