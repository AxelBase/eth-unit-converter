// Basic conversions
export function weiToGwei(wei: bigint): bigint {
    try {
        return wei / 1000000000n;
    } catch (err) {
        console.error('Error in weiToGwei:', err);
        return 0n;
    }
}

export function gweiToWei(gwei: bigint): bigint {
    try {
        return gwei * 1000000000n;
    } catch (err) {
        console.error('Error in gweiToWei:', err);
        return 0n;
    }
}

export interface GasExample {
    name: string;
    gasLimit: bigint;
}

export const gasExamples: GasExample[] = [
    { name: 'Simple ETH Transfer', gasLimit: 21000n },
    { name: 'ERC-20 Token Transfer', gasLimit: 65000n },
    { name: 'Smart Contract Deployment', gasLimit: 200000n }
];

export interface GasPrices {
    safeLow: number;
    average: number;
    fast: number;
    baseFee: number;
    timestamp: number;
}

export interface EthPrice {
    usd: number;
    timestamp: number;
}

// Calculate total cost in Wei using effective gas price (Gwei, can be fractional)
export function calculateTotalWei(gasPriceGwei: number, gasLimit: bigint): bigint {
    try {
        // Handle sub-Gwei precision: multiply by 100, round, divide
        const priceBig = BigInt(Math.round(gasPriceGwei * 1000)); // precision to 0.001 Gwei
        return (priceBig * gasLimit * 1000000000n) / 1000n; // convert back to Wei
    } catch (err) {
        console.error('Error calculating total Wei:', err);
        return 0n;
    }
}

// Improved ETH string: up to 9 decimals, no trimming if very small
export function weiToEthString(wei: bigint): string {
    try {
        if (wei === 0n) return '0';
        const eth = Number(wei) / 1e18;
        if (eth < 0.000001) {
            return eth.toFixed(9).replace(/0+$/, ''); // show up to 9 decimals for tiny amounts
        }
        return eth.toFixed(6).replace(/\.?0+$/, '');
    } catch (err) {
        console.error('Error in weiToEthString:', err);
        return '0';
    }
}

export function calculateUsd(ethString: string, usdPrice: number): string {
    try {
        const eth = parseFloat(ethString) || 0;
        return (eth * usdPrice).toFixed(2);
    } catch (err) {
        console.error('Error calculating USD:', err);
        return '0.00';
    }
}

export function effectiveGasPrice(baseFee: number, priorityFee: number, maxFee: number): number {
    try {
        return Math.min(maxFee, baseFee + priorityFee);
    } catch (err) {
        console.error('Error in effectiveGasPrice:', err);
        return 0;
    }
}

export function minerTip(effective: number, baseFee: number): number {
    try {
        return Math.max(0, effective - baseFee);
    } catch (err) {
        console.error('Error in minerTip:', err);
        return 0;
    }
}

export function burnedAmount(baseFee: number, gasLimit: bigint): bigint {
    try {
        const baseBig = BigInt(Math.round(baseFee * 1000));
        return (baseBig * gasLimit * 1000000000n) / 1000n;
    } catch (err) {
        console.error('Error in burnedAmount:', err);
        return 0n;
    }
}