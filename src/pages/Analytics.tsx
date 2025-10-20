import { FiTrendingUp, FiTrendingDown, FiActivity } from 'react-icons/fi';
import TradingCard from '@/components/trading/TradingCard';
import PriceChart from '@/components/trading/PriceChart';
import Card from '@/components/ui/Card';
import { useAppKitAccount } from '@reown/appkit/react';

export default function Analytics() {
  const { isConnected } = useAppKitAccount();

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">📈</div>
        <h2 className="text-2xl font-bold text-white mb-2">Analytics Unavailable</h2>
        <p className="text-gray-400">Connect your wallet to view analytics</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Trading Analytics</h1>
        <p className="text-gray-400">Deep insights into your trading performance</p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TradingCard
          title="Total P&L"
          value="\$0.00"
          change="+0.00%"
          icon={FiTrendingUp}
          iconColor="text-green-500"
        />
        <TradingCard
          title="Best Trade"
          value="\$0.00"
          change="+0.00%"
          icon={FiTrendingUp}
          iconColor="text-blue-500"
        />
        <TradingCard
          title="Worst Trade"
          value="\$0.00"
          change="-0.00%"
          icon={FiTrendingDown}
          iconColor="text-red-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PriceChart title="Portfolio Value Over Time" />
        <PriceChart title="Profit/Loss Distribution" />
      </div>

      {/* Trading Statistics */}
      <Card>
        <h3 className="text-xl font-bold text-white mb-4">Trading Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-gray-400 text-sm mb-1">Win Rate</p>
            <p className="text-2xl font-bold text-white">0%</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">Avg Profit</p>
            <p className="text-2xl font-bold text-green-400">\$0.00</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">Avg Loss</p>
            <p className="text-2xl font-bold text-red-400">\$0.00</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm mb-1">Sharpe Ratio</p>
            <p className="text-2xl font-bold text-white">0.00</p>
          </div>
        </div>
      </Card>

      {/* Token Performance */}
      <Card>
        <h3 className="text-xl font-bold text-white mb-4">Token Performance</h3>
        <div className="space-y-3">
          {['SOMNIA', 'USDT', 'WETH'].map((token) => (
            <div
              key={token}
              className="flex items-center justify-between p-3 bg-slate-900 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {token[0]}
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold">{token}</p>
                  <p className="text-gray-400 text-sm">0 trades</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">\$0.00</p>
                <p className="text-green-400 text-sm">+0.00%</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}