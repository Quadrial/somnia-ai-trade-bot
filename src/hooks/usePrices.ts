import { useState, useEffect, useCallback, useMemo } from 'react';
import { TokenPrice } from '@/types';
import { getTokenPrice } from '@/lib/dexAPI';

export const usePrices = (tokenAddresses: string[], interval = 30000) => {
  const [prices, setPrices] = useState<Record<string, TokenPrice>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Memoize token addresses to prevent unnecessary re-fetches
  const memoizedAddresses = useMemo(() => tokenAddresses, [tokenAddresses.join(',')]);

  const fetchPrices = useCallback(async () => {
    if (memoizedAddresses.length === 0) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const pricePromises = memoizedAddresses.map(async (address) => {
        const price = await getTokenPrice(address);
        return { address, price };
      });

      const results = await Promise.all(pricePromises);
      const priceMap: Record<string, TokenPrice> = {};

      results.forEach(({ address, price }) => {
        if (price) {
          priceMap[address] = price;
        }
      });

      setPrices(priceMap);
      setError(null);
    } catch (err) {
      console.error('Error fetching prices:', err);
      setError('Failed to fetch prices');
    } finally {
      setLoading(false);
    }
  }, [memoizedAddresses]);

  useEffect(() => {
    if (memoizedAddresses.length === 0) {
      setLoading(false);
      return;
    }

    fetchPrices();

    // Set up interval for periodic updates
    const intervalId = setInterval(fetchPrices, interval);

    return () => clearInterval(intervalId);
  }, [memoizedAddresses, interval, fetchPrices]);

  return {
    prices,
    loading,
    error,
    refresh: fetchPrices,
  };
};