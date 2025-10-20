import { useState, useEffect } from 'react';
import { FiPower, FiSettings } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useSupabase } from '@/hooks/useSupabase';
import { getBotSettings, updateBotSettings } from '@/lib/supabase';
import Card from '../ui/Card';

export default function BotStatus() {
  const { user } = useSupabase();
  const [isActive, setIsActive] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadBotStatus();
    }
  }, [user]);

  const loadBotStatus = async () => {
    if (!user) return;
    
    try {
      const settings = await getBotSettings(user.id);
      setIsActive(settings?.is_active || false);
    } catch (error) {
      console.error('Error loading bot status:', error);
    }
  };

  const toggleBot = async () => {
    if (!user) return;

    setLoading(true);
    try {
      const newStatus = !isActive;
      await updateBotSettings(user.id, { is_active: newStatus });
      setIsActive(newStatus);
      
      console.log(newStatus ? '🤖 Bot started' : '🛑 Bot stopped');
    } catch (error) {
      console.error('Error toggling bot:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-2 border-primary-500/30">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={`relative ${isActive ? 'animate-pulse-slow' : ''}`}>
            <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
              isActive 
                ? 'bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/50' 
                : 'bg-slate-700'
            }`}>
              <FiPower size={28} className="text-white" />
            </div>
            {isActive && (
              <div className="absolute -right-1 -top-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-800 animate-pulse" />
            )}
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-white mb-1">AI Trading Bot</h3>
            <p className="text-gray-400 text-sm">
              {isActive ? (
                <span className="text-green-400">● Active - Monitoring markets</span>
              ) : (
                'Inactive - Bot is paused'
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/settings"
            className="btn-secondary flex items-center gap-2"
          >
            <FiSettings size={18} />
            <span className="hidden sm:inline">Configure</span>
          </Link>
          
          <button
            onClick={toggleBot}
            disabled={loading || !user}
            className={`px-6 py-2.5 rounded-lg font-semibold transition-all disabled:opacity-50 ${
              isActive
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {loading ? 'Loading...' : isActive ? 'Stop Bot' : 'Start Bot'}
          </button>
        </div>
      </div>
    </Card>
  );
}