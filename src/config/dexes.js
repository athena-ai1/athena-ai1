// DEX Registry — BNB Chain
export const DEXES = [
    {
        name: 'PancakeSwap V2',
        slug: 'pancakeswap',
        router: '0x10ED43C718714eb63d5aA57B78B54704E256024E',
        factory: '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73',
        fee: 0.0025, // 0.25%
        color: '#D4A017',
        logo: '🥞',
    },
    {
        name: 'SushiSwap',
        slug: 'sushiswap',
        router: '0x1b02dA8Cb0d097eB8D57A175b88c7D8b47997506',
        factory: '0xc35DADB65012eC5796536bD9864eD8773aBc74C4',
        fee: 0.003, // 0.3%
        color: '#E04DBE',
        logo: '🍣',
    },
];

export function getDexBySlug(slug) {
    return DEXES.find((d) => d.slug === slug);
}
