'use client';

import { useEffect } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import useSwapStore from '@/stores/useSwapStore';
import { ROUTER_ABI, ERC20_ABI } from '@/config/abis';
import { WBNB_ADDRESS } from '@/config/tokens';

export default function useSwap() {
    const { address } = useAccount();
    const { writeContract, data: txHash, error: writeError, isPending: writePending } = useWriteContract();
    const { isLoading: txLoading, isSuccess: txSuccess, isError: txError } = useWaitForTransactionReceipt({ hash: txHash });
    const { tokenIn, tokenOut, amountIn, route, slippage, deadline, txStatus, setTxStatus, setTxHash } = useSwapStore();

    useEffect(() => {
        if (txHash) setTxHash(txHash);
    }, [txHash, setTxHash]);

    useEffect(() => {
        if (writeError || txError) {
            setTxStatus('error');
        } else if (txSuccess && txStatus === 'swapping') {
            setTxStatus('success');
        } else if (txSuccess && txStatus === 'approving') {
            setTxStatus('idle'); // Need to set idle to show the swap button again
        } else if (writePending || txLoading) {
            // Keep it as approving/swapping
        }
    }, [txSuccess, txError, writeError, txLoading, writePending, txStatus, setTxStatus]);

    const approve = async () => {
        if (!route || !tokenIn || tokenIn.isNative || !amountIn) return;

        try {
            setTxStatus('approving');
            const amountInWei = parseUnits(amountIn, tokenIn.decimals);
            writeContract({
                address: tokenIn.address,
                abi: ERC20_ABI,
                functionName: 'approve',
                args: [route.dex.router, amountInWei],
            });
        } catch (err) {
            console.error('Approval error:', err);
            setTxStatus('error');
        }
    };

    const swap = async () => {
        if (!route || !address || !amountIn) return;

        try {
            setTxStatus('swapping');
            const amountInWei = parseUnits(amountIn, tokenIn.decimals);
            const amountOutMin = parseUnits(
                (parseFloat(route.amountOut) * (1 - slippage / 100)).toFixed(tokenOut.decimals),
                tokenOut.decimals
            );
            const deadlineTs = BigInt(Math.floor(Date.now() / 1000) + deadline * 60);

            // Determine path addresses
            const pathAddresses = route.pathAddresses || [
                tokenIn.isNative ? WBNB_ADDRESS : tokenIn.address,
                tokenOut.isNative ? WBNB_ADDRESS : tokenOut.address,
            ];

            if (tokenIn.isNative) {
                // swapExactETHForTokens
                writeContract({
                    address: route.dex.router,
                    abi: ROUTER_ABI,
                    functionName: 'swapExactETHForTokens',
                    args: [amountOutMin, pathAddresses, address, deadlineTs],
                    value: amountInWei,
                });
            } else if (tokenOut.isNative) {
                // swapExactTokensForETH
                writeContract({
                    address: route.dex.router,
                    abi: ROUTER_ABI,
                    functionName: 'swapExactTokensForETH',
                    args: [amountInWei, amountOutMin, pathAddresses, address, deadlineTs],
                });
            } else {
                // swapExactTokensForTokens
                writeContract({
                    address: route.dex.router,
                    abi: ROUTER_ABI,
                    functionName: 'swapExactTokensForTokens',
                    args: [amountInWei, amountOutMin, pathAddresses, address, deadlineTs],
                });
            }
        } catch (err) {
            console.error('Swap error:', err);
            setTxStatus('error');
        }
    };

    return { approve, swap, txHash, txLoading, txSuccess };
}
