import { useState } from 'react';
import { FiSave, FiRefreshCw } from 'react-icons/fi';
import BotSettings from '@/components/bot/BotSettings';
import SwapInterface from '@/components/trading/SwapInterface';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useAppKitAccount } from '@reown/appkit/react';

export default function Settings() {
  const { isConnected } = useAppKitAccount();
  const [activeTab, setActiveTab] = useState<'bot' | 'trading' | 'account'>('bot');

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">⚙️</div>
        <h2 className="text-2xl font-bold text-white mb-2">Settings Unavailable</h2>
        <p className="text-gray-400">Connect your wallet to access settings</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-400">Configure your trading bot and account preferences</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-700">
        <button
          onClick={() => setActiveTab('bot')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'bot'
              ? 'text-white border-b-2 border-primary-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Bot Settings
        </button>
        <button
          onClick={() => setActiveTab('trading')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'trading'
              ? 'text-white border-b-2 border-primary-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Manual Trading
        </button>
        <button
          onClick={() => setActiveTab('account')}
          className={`px-6 py-3 font-semibold transition-all ${
            activeTab === 'account'
              ? 'text-white border-b-2 border-primary-500'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Account
        </button>
      </div>

      {/* Tab Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeTab === 'bot' && (
          <>
            <BotSettings />
            <Card>
              <h3 className="text-xl font-bold text-white mb-4">Bot Information</h3>
              <div className="space-y-4 text-gray-400">
                <p>
                  The AI trading bot monitors token prices in real-time and executes trades
                  based on your configured parameters.
                </p>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-yellow-400 font-semibold mb-2">⚠️ Important</p>
                  <ul className="text-sm space-y-1">
                    <li>• Always test with small amounts first</li>
                    <li>• Monitor bot performance regularly</li>
                    <li>• Set appropriate stop-loss limits</li>
                    <li>• Crypto trading involves risk</li>
                  </ul>
                </div>
              </div>
            </Card>
          </>
        )}

        {activeTab === 'trading' && (
          <>
            <SwapInterface />
            <Card>
              <h3 className="text-xl font-bold text-white mb-4">Trading Guide</h3>
              <div className="space-y-3 text-gray-400 text-sm">
                <div>
                  <p className="text-white font-semibold mb-1">How to Swap</p>
                  <p>Enter the amount you want to swap, select tokens, and click Swap.</p>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Slippage</p>
                  <p>The difference between expected and actual price. Higher slippage = faster execution.</p>
                </div>
                <div>
                  <p className="text-white font-semibold mb-1">Gas Fees</p>
                  <p>Network fees required to process transactions on the blockchain.</p>
                </div>
              </div>
            </Card>
          </>
        )}

        {activeTab === 'account' && (
          <>
            <Card>
              <h3 className="text-xl font-bold text-white mb-4">Account Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">
                    Notification Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="input"
                  />
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">
                    Display Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter display name"
                    className="input"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold">Trade Notifications</p>
                    <p className="text-gray-400 text-sm">Get notified of bot trades</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-slate-700 peer-focus:ring-2 peer-focus:ring-primary-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                  </label>
                </div>
                <Button className="w-full flex items-center justify-center gap-2">
                  <FiSave size={18} />
                  Save Changes
                </Button>
              </div>
            </Card>
            <Card>
              <h3 className="text-xl font-bold text-white mb-4">Danger Zone</h3>
              <div className="space-y-3">
                <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 px-4 py-3 rounded-lg font-semibold transition-all">
                  Clear All Trade History
                </button>
                <button className="w-full bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/30 px-4 py-3 rounded-lg font-semibold transition-all">
                  Reset Bot Settings
                </button>
                <button className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg font-semibold transition-all">
                  Disconnect & Sign Out
                </button>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}