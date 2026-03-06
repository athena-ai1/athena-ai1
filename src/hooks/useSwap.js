'use client';

import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits, maxUint256 } from 'viem';
import useSwapStore from '@/stores/useSwapStore';
import { ROUTER_ABI, ERC20_ABI } from '@/config/abis';
import { WBNB_ADDRESS } from '@/config/tokens';

export default function useSwap() {
    const { address } = useAccount();
    const { writeContract, data: txHash } = useWriteContract();
    const { isLoading: txLoading, isSuccess: txSuccess } = useWaitForTransactionReceipt({ hash: txHash });
    const { tokenIn, tokenOut, amountIn, route, slippage, deadline, setTxStatus, setTxHash } = useSwapStore();

    const approve = async () => {
        if (!route || !tokenIn || tokenIn.isNative) return;

        try {
            setTxStatus('approving');
            writeContract({
                address: tokenIn.address,
                abi: ERC20_ABI,
                functionName: 'approve',
                args: [route.dex.router, maxUint256],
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
