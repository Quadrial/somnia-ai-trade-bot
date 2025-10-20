export const APP_NAME = 'Somnia AI Trading Bot';
export const APP_DESCRIPTION = 'AI-powered decentralized trading platform';

// Chain IDs
export const MAINNET_CHAIN_ID = 5031;
export const TESTNET_CHAIN_ID = 50312;
export const CHAIN_ID = parseInt(import.meta.env.VITE_CHAIN_ID || String(TESTNET_CHAIN_ID));

// RPC URLs
export const MAINNET_RPC_URL = 'https://api.infra.mainnet.somnia.network/';
export const TESTNET_RPC_URL = 'https://dream-rpc.somnia.network/';
export const RPC_URL = CHAIN_ID === MAINNET_CHAIN_ID ? MAINNET_RPC_URL : TESTNET_RPC_URL;

// Contract Addresses
export const MULTICALL_V3_MAINNET = '0x5e44F178E8cF9B2F5409B6f18ce936aB817C5a11';
export const MULTICALL_V3_TESTNET = '0x841b8199E6d3Db3C6f264f6C2bd8848b3cA64223';
export const ENTRYPOINT_V07_ADDRESS = '0x0000000071727De22E5E9d8BAf0edAc6f37da032';
export const FACTORY_ADDRESS = '0x4be0ddfebca9a5a4a617dee4dece99e7c862dceb';
export const TRADING_CONTRACT_ADDRESS = import.meta.env.VITE_TRADING_CONTRACT_ADDRESS;

export const DEFAULT_SLIPPAGE = parseFloat(import.meta.env.VITE_DEFAULT_SLIPPAGE || '1');

export const BOT_CONFIG = {
  DEFAULT_MIN_PROFIT: 10,
  DEFAULT_STOP_LOSS: 5,
  DEFAULT_MAX_TRADE: 100,
  PRICE_CHECK_INTERVAL: 30000, // 30 seconds
  MAX_RETRIES: 3,
};

export const SUPPORTED_TOKENS = [
  { symbol: 'SOMNIA', address: '0x0000000000000000000000000000000000000000', decimals: 18 },
  { symbol: 'USDT', address: '0x...', decimals: 6 },
  { symbol: 'WETH', address: '0x...', decimals: 18 },
];

export const DEX_OPTIONS = [
  { name: '1inch', value: '1inch' },
  { name: 'Rubic', value: 'rubic' },
  { name: 'SomniaSwap', value: 'somniaswap' },
];