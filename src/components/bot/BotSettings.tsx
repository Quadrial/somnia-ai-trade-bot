import { useState, useEffect } from 'react';
import { useSupabase } from '@/hooks/useSupabase';
import { getBotSettings, updateBotSettings } from '@/lib/supabase';
import Button from '../ui/Button';
import Card from '../ui/Card';
import type { BotSettings as BotSettingsType } from '@/types';

export default function BotSettings() {
  const { user } = useSupabase();
  const [settings, setSettings] = useState<Partial<BotSettingsType>>({
    min_profit_percent: 10,
    stop_loss_percent: 5,
    max_trade_amount: 100,
    slippage_tolerance: 1,
    base_token: 'SOMNIA',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      loadSettings();
    }
  }, [user]);

  const loadSettings = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const data = await getBotSettings(user.id);
      if (data) {
        setSettings(data);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    try {
      await updateBotSettings(user.id, settings);
      console.log('✅ Settings saved');
    } catch (error) {
      console.error('Error saving settings:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
          <p className="text-gray-400 mt-4">Loading settings...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h3 className="text-xl font-bold text-white mb-6">Bot Configuration</h3>
      
      <div className="space-y-6">
        {/* Base Token */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Base Token</label>
          <select
            value={settings.base_token}
            onChange={(e) => setSettings({ ...settings, base_token: e.target.value })}
            className="input"
          >
            <option value="SOMNIA">SOMNIA</option>
            <option value="USDT">USDT</option>
            <option value="WETH">WETH</option>
          </select>
        </div>

        {/* Min Profit */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Minimum Profit Target (%)
          </label>
          <input
            type="number"
            value={settings.min_profit_percent}
            onChange={(e) => setSettings({ ...settings, min_profit_percent: parseFloat(e.target.value) })}
            className="input"
            min="1"
            max="100"
            step="0.5"
          />
          <p className="text-gray-500 text-xs mt-1">
            Bot will sell when profit reaches this percentage
          </p>
        </div>

        {/* Stop Loss */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Stop Loss (%)
          </label>
          <input
            type="number"
            value={settings.stop_loss_percent}
            onChange={(e) => setSettings({ ...settings, stop_loss_percent: parseFloat(e.target.value) })}
            className="input"
            min="1"
            max="50"
            step="0.5"
          />
          <p className="text-gray-500 text-xs mt-1">
            Bot will sell to prevent larger losses
          </p>
        </div>

        {/* Max Trade Amount */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Max Trade Amount
          </label>
          <input
            type="number"
            value={settings.max_trade_amount}
            onChange={(e) => setSettings({ ...settings, max_trade_amount: parseFloat(e.target.value) })}
            className="input"
            min="1"
            step="1"
          />
          <p className="text-gray-500 text-xs mt-1">
            Maximum amount per trade in base token
          </p>
        </div>

        {/* Slippage */}
        <div>
          <label className="text-gray-400 text-sm mb-2 block">
            Slippage Tolerance (%)
          </label>
          <input
            type="number"
            value={settings.slippage_tolerance}
            onChange={(e) => setSettings({ ...settings, slippage_tolerance: parseFloat(e.target.value) })}
            className="input"
            min="0.1"
            max="10"
            step="0.1"
          />
          <p className="text-gray-500 text-xs mt-1">
            Maximum acceptable slippage for trades
          </p>
        </div>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          isLoading={saving}
          className="w-full"
        >
          Save Settings
        </Button>
      </div>
    </Card>
  );
}