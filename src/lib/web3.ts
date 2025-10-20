import { ethers } from 'ethers';
import { RPC_URL, CHAIN_ID } from '@/config/constants';

export const getProvider = () => {
  return new ethers.JsonRpcProvider(RPC_URL);
};

export const getSigner = async () => {
  if (typeof window.ethereum !== 'undefined') {
    await window.ethereum.request({ method: 'eth_requestAccounts' });
    const provider = new ethers.BrowserProvider(window.ethereum);
    return provider.getSigner();
  }
  throw new Error('No wallet detected');
};

export const getBalance = async (
  address: string, 
  tokenAddress?: string
): Promise<string> => {
  const provider = getProvider();
  
  if (!tokenAddress) {
    const balance = await provider.getBalance(address);
    return ethers.formatEther(balance);
  } else {
    const tokenABI = [
      'function balanceOf(address) view returns (uint256)',
      'function decimals() view returns (uint8)'
    ];
    const contract = new ethers.Contract(tokenAddress, tokenABI, provider);
    const [balance, decimals] = await Promise.all([
      contract.balanceOf(address),
      contract.decimals()
    ]);
    return ethers.formatUnits(balance, decimals);
  }
};

export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const isValidAddress = (address: string): boolean => {
  return ethers.isAddress(address);
};

export const switchNetwork = async () => {
  try {
    await window.ethereum?.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: `0x${CHAIN_ID.toString(16)}` }],
    });
  } catch (error: any) {
    if (error.code === 4902) {
      await window.ethereum?.request({
        method: 'wallet_addEthereumChain',
        params: [{
          chainId: `0x${CHAIN_ID.toString(16)}`,
          chainName: 'Somnia Network',
          nativeCurrency: {
            name: 'Somnia',
            symbol: 'STT',
            decimals: 18,
          },
          rpcUrls: [RPC_URL],
          blockExplorerUrls: ['https://explorer.somnia.network'],
        }],
      });
    }
  }
};