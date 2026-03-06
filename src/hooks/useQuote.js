'use client';

import { useEffect, useRef } from 'react';
import useSwapStore from '@/stores/useSwapStore';

export default function useQuote() {
    const {
        tokenIn,
        tokenOut,
        amountIn,
        setAmountOut,
        setRoute,
        setAllRoutes,
        setLoading,
        setError,
    } = useSwapStore();

    const timerRef = useRef(null);

    useEffect(() => {
        // Clear previous timer
        if (timerRef.current) clearTimeout(timerRef.current);

        // Validate inputs
        if (!tokenIn || !tokenOut || !amountIn || parseFloat(amountIn) <= 0) {
            setAmountOut('');
            setRoute(null);
            setAllRoutes([]);
            return;
        }

        setLoading(true);

        // Debounce 500ms
        timerRef.current = setTimeout(async () => {
            try {
                const params = new URLSearchParams({
                    tokenIn: tokenIn.address,
                    tokenOut: tokenOut.address,
                    amountIn: amountIn,
                    decimalsIn: tokenIn.decimals.toString(),
                    decimalsOut: tokenOut.decimals.toString(),
                });

                const res = await fetch(`/api/quote?${params}`);
                const data = await res.json();

                if (data.error) {
                    setError(data.error);
                    setAmountOut('');
                    setRoute(null);
                    setLoading(false);
                    return;
                }

                setAmountOut(data.bestRoute?.amountOut || '');
                setRoute(data.bestRoute || null);
                setAllRoutes(data.allRoutes || []);
                setError(null);
            } catch (err) {
                console.error('Quote fetch error:', err);
                setError('Failed to fetch quote');
                setAmountOut('');
                setRoute(null);
            } finally {
                setLoading(false);
            }
        }, 500);

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [tokenIn, tokenOut, amountIn, setAmountOut, setRoute, setAllRoutes, setLoading, setError]);
}
