'use client';

import { motion } from 'framer-motion';
import useSwapStore from '@/stores/useSwapStore';
import { ArrowRight, Zap, TrendingUp } from 'lucide-react';

export default function SwapAnalytics() {
    const { route, tokenIn, tokenOut, amountIn, slippage } = useSwapStore();

    if (!route || !amountIn) return null;

    const priceImpact = route.priceImpact || 0;
    const minReceived = route.amountOut
        ? (parseFloat(route.amountOut) * (1 - slippage / 100)).toFixed(6)
        : '0';
    const rate = route.amountOut && amountIn
        ? (parseFloat(route.amountOut) / parseFloat(amountIn)).toFixed(6)
        : '—';

    const impactColor =
        priceImpact < 1 ? 'text-success' : priceImpact < 3 ? 'text-warning' : 'text-error';

    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="space-y-2 px-1"
        >
            {/* Rate */}
            <div className="flex items-center justify-between py-2">
                <span className="text-xs text-text-muted flex items-center gap-1.5">
                    <TrendingUp size={12} />
                    Rate
                </span>
                <span className="text-xs font-mono text-text-secondary">
                    1 {tokenIn?.symbol} = {rate} {tokenOut?.symbol}
                </span>
            </div>

            {/* Price Impact */}
            <div className="flex items-center justify-between py-2 border-t border-border/30">
                <span className="text-xs text-text-muted flex items-center gap-1.5">
                    <Zap size={12} />
                    Price Impact
                </span>
                <span className={`text-xs font-mono font-medium ${impactColor}`}>
                    {priceImpact.toFixed(2)}%
                </span>
            </div>

            {/* Minimum Received */}
            <div className="flex items-center justify-between py-2 border-t border-border/30">
                <span className="text-xs text-text-muted">Min. Received</span>
                <span className="text-xs font-mono text-text-secondary">
                    {minReceived} {tokenOut?.symbol}
                </span>
            </div>

            {/* Slippage */}
            <div className="flex items-center justify-between py-2 border-t border-border/30">
                <span className="text-xs text-text-muted">Slippage Tolerance</span>
                <span className="text-xs font-mono text-text-secondary">{slippage}%</span>
            </div>

            {/* Route */}
            {route.dex && (
                <div className="flex items-center justify-between py-2 border-t border-border/30">
                    <span className="text-xs text-text-muted">Route via</span>
                    <div className="flex items-center gap-1.5">
                        <span className="text-sm">{route.dex.logo}</span>
                        <span className="text-xs font-medium text-text-secondary">{route.dex.name}</span>
                    </div>
                </div>
            )}

            {/* Path */}
            {route.path && (
                <div className="flex items-center justify-between py-2 border-t border-border/30">
                    <span className="text-xs text-text-muted">Path</span>
                    <div className="flex items-center gap-1">
                        {route.path.map((symbol, i) => (
                            <span key={i} className="flex items-center gap-1">
                                <span className="text-xs font-mono text-accent-neon">{symbol}</span>
                                {i < route.path.length - 1 && (
                                    <ArrowRight size={10} className="text-text-disabled" />
                                )}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </motion.div>
    );
}
