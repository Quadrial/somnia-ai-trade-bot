import { useState } from 'react';
import { FiFilter, FiDownload } from 'react-icons/fi';
import TradeHistory from '@/components/trading/TradeHistory';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { useAppKitAccount } from '@reown/appkit/react';

export default function Trades() {
  const { isConnected } = useAppKitAccount();
  const [filter, setFilter] = useState<'all' | 'buy' | 'sell'>('all');

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="text-2xl font-bold text-white mb-2">No Trades Available</h2>
        <p className="text-gray-400">Connect your wallet to view your trade history</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Trade History</h1>
          <p className="text-gray-400">View all your completed trades</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Filter Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'all'
                  ? 'bg-primary-500 text-white'
                  : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('buy')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'buy'
                  ? 'bg-green-500 text-white'
                  : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
              }`}
            >
              Buys
            </button>
            <button
              onClick={() => setFilter('sell')}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === 'sell'
                  ? 'bg-red-500 text-white'
                  : 'bg-slate-800 text-gray-400 hover:bg-slate-700'
              }`}
            >
              Sells
            </button>
          </div>

          {/* Export Button */}
          <Button variant="secondary" className="flex items-center gap-2">
            <FiDownload size={18} />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <h3 className="text-gray-400 text-sm mb-2">Total Trades</h3>
          <p className="text-3xl font-bold text-white">0</p>
        </Card>
        <Card>
          <h3 className="text-gray-400 text-sm mb-2">Successful Trades</h3>
          <p className="text-3xl font-bold text-green-400">0</p>
        </Card>
        <Card>
          <h3 className="text-gray-400 text-sm mb-2">Failed Trades</h3>
          <p className="text-3xl font-bold text-red-400">0</p>
        </Card>
      </div>

      {/* Trade History Table */}
      <TradeHistory />
    </div>
  );
}