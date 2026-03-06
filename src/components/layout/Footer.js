'use client';

import { Zap, Github, ExternalLink } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="border-t border-border mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #5C7CFF, #00E0FF)' }}
                        >
                            <Zap size={14} className="text-white" strokeWidth={2.5} />
                        </div>
                        <span className="text-sm font-semibold text-text-secondary">
                            Athena Protocol
                        </span>
                        <span className="text-xs text-text-muted">v1.0</span>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-6">
                        <a href="https://bscscan.com" target="_blank" rel="noopener noreferrer"
                            className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors"
                        >
                            <ExternalLink size={12} />
                            BscScan
                        </a>
                        <a href="#" className="flex items-center gap-1.5 text-xs text-text-muted hover:text-text-secondary transition-colors">
                            <Github size={12} />
                            GitHub
                        </a>
                    </div>

                    {/* Chain Badge */}
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                        style={{
                            background: 'rgba(255,170,0,0.08)',
                            border: '1px solid rgba(255,170,0,0.15)',
                        }}
                    >
                        <div className="w-2 h-2 rounded-full bg-warning"
                            style={{ boxShadow: '0 0 6px rgba(255,170,0,0.4)' }}
                        />
                        <span className="text-xs font-mono text-warning">BNB Chain</span>
                    </div>
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 text-center">
                    <p className="text-xs text-text-disabled">
                        Athena Protocol does not hold or custody user funds. All swaps are executed directly on-chain.
                    </p>
                </div>
            </div>
        </footer>
    );
}
