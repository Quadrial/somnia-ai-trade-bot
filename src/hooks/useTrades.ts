import { useState, useEffect } from 'react';
import type { Trade } from '@/types';
import { getTrades, subscribeToTrades } from '@/lib/supabase';

export const useTrades = (userId: string | undefined) => {
  const [trades, setTrades] = useState<Trade[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    loadTrades();

    // Subscribe to real-time updates
    const subscription = subscribeToTrades(userId, (payload) => {
      console.log('Trade update:', payload);
      loadTrades(); // Reload trades on change
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  const loadTrades = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const data = await getTrades(userId);
      setTrades(data);
      setError(null);
    } catch (err) {
      console.error('Error loading trades:', err);
      setError('Failed to load trades');
    } finally {
      setLoading(false);
    }
  };

  return {
    trades,
    loading,
    error,
    refresh: loadTrades,
  };
};