import { useAppKitAccount } from '@reown/appkit/react';
import { FiDollarSign, FiTrendingUp, FiActivity, FiAlertCircle } from 'react-icons/fi';
import TradingCard from '@/components/trading/TradingCard';
import TradeHistory from '@/components/trading/TradeHistory';
import BotStatus from '@/components/bot/BotStatus';
import PriceChart from '@/components/trading/PriceChart';
import WalletConnect from '@/components/wallet/WalletConnect';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import HealthCheck from '@/components/ui/HealthCheck';
import { useWallet } from '@/hooks/useWallet';
import { formatCurrency } from '@/utils/formatters';

export default function Dashboard() {
  const { isConnected, isConnecting } = useAppKitAccount();
  const { balance } = useWallet();

  if (isConnecting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" text="Connecting wallet..." />
      </div>
    );
  }

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh]">
        <div className="text-6xl mb-6 animate-bounce">🔒</div>
        <h2 className="text-3xl font-bold text-white mb-3 text-center">
          Welcome to Somnia AI Trading
        </h2>
        <p className="text-gray-400 mb-8 text-center max-w-md">
          Connect your wallet to access the AI-powered trading platform and start automating your trades
        </p>
        <div className="flex gap-4">
          <w3m-button />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary-400 to-pink-500 bg-clip-text text-transparent mb-2">
            AI Trading Dashboard
          </h1>
          <p className="text-gray-400">
            Monitor your automated trades and portfolio performance
          </p>
        </div>
      </div>

      {/* Bot Status */}
      <BotStatus />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <TradingCard
          title="Portfolio Value"
          value={formatCurrency(parseFloat(balance) * 0.1 || 0)}
          change="+0.00%"
          icon={FiDollarSign}
          iconColor="text-green-500"
        />
        <TradingCard
          title="Total Profit"
          value="\$0.00"
          change="+0.00%"
          icon={FiTrendingUp}
          iconColor="text-blue-500"
        />
        <TradingCard
          title="Active Trades"
          value="0"
          change="0 today"
          icon={FiActivity}
          iconColor="text-purple-500"
        />
        <TradingCard
          title="Win Rate"
          value="0%"
          change="0/0"
          icon={FiAlertCircle}
          iconColor="text-yellow-500"
        />
      </div>

      {/* Charts & Wallet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PriceChart title="SOMNIA Price (24h)" />
        </div>
        <div className="space-y-4">
          <WalletConnect />
          <HealthCheck />
        </div>
      </div>

      {/* Trade History */}
      <TradeHistory />
    </div>
  );
}