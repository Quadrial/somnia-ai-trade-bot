import { useAppKitAccount } from '@reown/appkit/react';
import { useWallet } from '@/hooks/useWallet';
import { formatCurrency, formatNumber } from '@/utils/formatters';
import { FiRefreshCw } from 'react-icons/fi';

export default function WalletConnect() {
  const { isConnected } = useAppKitAccount();
  const { address, balance, loading, refreshBalance } = useWallet();

  if (!isConnected) {
    return (
      <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
        <div className="text-center">
          <div className="text-6xl mb-4">👛</div>
          <h3 className="text-xl font-bold text-white mb-2">
            No Wallet Connected
          </h3>
          <p className="text-gray-400 mb-4">
            Connect your wallet to start trading
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl p-6 border border-slate-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-white">Wallet Info</h3>
        <button
          onClick={refreshBalance}
          disabled={loading}
          className="text-gray-400 hover:text-white transition-colors disabled:opacity-50"
          title="Refresh balance"
        >
          <FiRefreshCw size={18} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-gray-400 text-sm mb-1">Address</p>
          <p className="text-white font-mono text-sm break-all">
            {address}
          </p>
        </div>

        <div>
          <p className="text-gray-400 text-sm mb-1">Balance</p>
          <p className="text-white text-2xl font-bold">
            {formatNumber(parseFloat(balance), 4)} STT
          </p>
          <p className="text-gray-400 text-sm">
            ≈ {formatCurrency(parseFloat(balance) * 0.1)} {/* Mock USD value */}
          </p>
        </div>
      </div>
    </div>
  );
}