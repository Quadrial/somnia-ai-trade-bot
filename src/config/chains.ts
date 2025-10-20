import { defineChain } from 'viem';
import { 
  CHAIN_ID, 
  MAINNET_CHAIN_ID,
  TESTNET_CHAIN_ID,
  MAINNET_RPC_URL,
  TESTNET_RPC_URL
} from './constants';

// Somnia Mainnet
export const somniaMainnet = defineChain({
  id: MAINNET_CHAIN_ID,
  name: 'Somnia Network',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia',
    symbol: 'SOMI',
  },
  rpcUrls: {
    default: {
      https: MAINNET_RPC_URL,
    },
    public: {
      http: [MAINNET_RPC_URL],
    },
  },
  blockExplorers: {
    default: { 
      name: 'Somnia Explorer', 
      url: 'https://explorer.somnia.network' 
    },
  },
  testnet: false,
});

// Somnia Testnet
export const somniaTestnet = defineChain({
  id: TESTNET_CHAIN_ID,
  name: 'Somnia Testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Somnia Testnet',
    symbol: 'STT',
  },
  rpcUrls: {
    default: {
      https: TESTNET_RPC_URL,
    },
    public: {
      http: [TESTNET_RPC_URL],
    },
  },
  blockExplorers: {
    default: { 
      name: 'Shannon Explorer', 
      url: 'https://shannon-explorer.somnia.network/' 
    },
    alternative: {
      name: 'Somnia Testnet SocialScan',
      url: 'https://somnia-testnet.socialscan.io/'
    }
  },
  testnet: true,
});

// Default chain based on CHAIN_ID
export const somniaChain = CHAIN_ID === MAINNET_CHAIN_ID ? somniaMainnet : somniaTestnet;

// Export both chains for flexibility
export const supportedChains = [somniaMainnet, somniaTestnet];