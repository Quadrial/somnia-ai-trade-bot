import { createClient } from '@supabase/supabase-js';
import type { User, BotSettings, Trade } from '@/types';
import { ENV } from '@/config/env';

const supabaseUrl = ENV.SUPABASE_URL;
const supabaseAnonKey = ENV.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'https://demo.supabase.co') {
  console.warn('⚠️ Using demo Supabase configuration. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment variables.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Auth helpers
export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error) throw error;
  return user;
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

// Profile helpers
export const getProfile = async (userId: string): Promise<User | null> => {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

export const updateProfile = async (userId: string, updates: Partial<User>) => {
  const { data, error } = await supabase
    .from('profiles')
    .upsert({ 
      id: userId, 
      ...updates, 
      updated_at: new Date().toISOString() 
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Bot settings helpers
export const getBotSettings = async (userId: string): Promise<BotSettings | null> => {
  const { data, error } = await supabase
    .from('bot_settings')
    .select('*')
    .eq('user_id', userId)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error;
  return data;
};

export const updateBotSettings = async (
  userId: string, 
  settings: Partial<BotSettings>
): Promise<BotSettings> => {
  const { data, error } = await supabase
    .from('bot_settings')
    .upsert({ 
      user_id: userId, 
      ...settings, 
      updated_at: new Date().toISOString() 
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Trade helpers
export const getTrades = async (userId: string, limit = 50): Promise<Trade[]> => {
  const { data, error } = await supabase
    .from('trades')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data || [];
};

export const createTrade = async (tradeData: Omit<Trade, 'id' | 'created_at'>): Promise<Trade> => {
  const { data, error } = await supabase
    .from('trades')
    .insert(tradeData)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

export const updateTrade = async (tradeId: string, updates: Partial<Trade>) => {
  const { data, error } = await supabase
    .from('trades')
    .update(updates)
    .eq('id', tradeId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
};

// Real-time subscriptions
export const subscribeToTrades = (
  userId: string,
  callback: (payload: any) => void
) => {
  return supabase
    .channel(`trades:user_id=eq.${userId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'trades',
        filter: `user_id=eq.${userId}`,
      },
      callback
    )
    .subscribe();
};