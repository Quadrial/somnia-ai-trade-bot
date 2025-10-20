import { useAppKitAccount } from '@reown/appkit/react';
import { useEffect, useState } from 'react';
import { getBalance } from '@/lib/web3';

export const useWallet = () => {
  const { address, isConnected, status } = useAppKitAccount();
  const [balance, setBalance] = useState<string>('0');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      loadBalance();
    }
  }, [isConnected, address]);

  const loadBalance = async () => {
    if (!address) return;
    
    setLoading(true);
    try {
      const bal = await getBalance(address);
      setBalance(bal);
    } catch (error) {
      console.error('Error loading balance:', error);
    } finally {
      setLoading(false);
    }
  };

  return {
    address,
    isConnected,
    status,
    balance,
    loading,
    refreshBalance: loadBalance,
  };
};