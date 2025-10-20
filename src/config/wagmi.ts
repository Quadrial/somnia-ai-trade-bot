import { createAppKit } from '@reown/appkit/react';
import { WagmiAdapter } from '@reown/appkit-adapter-wagmi';
import { QueryClient } from '@tanstack/react-query';
import { supportedChains, somniaChain } from './chains';
import { APP_NAME, APP_DESCRIPTION } from './constants';
import { ENV } from './env';

const projectId = ENV.REOWN_PROJECT_ID;

if (!projectId || projectId === 'demo-project-id') {
  console.warn('⚠️ Using demo project ID. Please set VITE_REOWN_PROJECT_ID in your environment variables.');
}

export const wagmiAdapter = new WagmiAdapter({
  networks: supportedChains,
  projectId,
});

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 3,
    },
  },
});

export const modal = createAppKit({
  adapters: [wagmiAdapter],
  networks: supportedChains,
  projectId,
  defaultNetwork: somniaChain,
  metadata: {
    name: APP_NAME,
    description: APP_DESCRIPTION,
    url: 'https://somnia-trading.vercel.app',
    icons: ['https://somnia-trading.vercel.app/logo.png'],
  },
  features: {
    analytics: true,
    email: true,
    socials: ['google', 'github', 'apple', 'discord'],
    emailShowWallets: true,
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#8b5cf6',
    '--w3m-border-radius-master': '8px',
  },
});

export const config = wagmiAdapter.wagmiConfig;