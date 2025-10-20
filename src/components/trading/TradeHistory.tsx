import { useTrades } from '@/hooks/useTrades';
import { useSupabase } from '@/hooks/useSupabase';
import { formatTimeAgo, formatPercent, formatNumber } from '@/utils/formatters';
import { FiRefreshCw, FiExternalLink } from 'react-icons/fi';
import Card from '../ui/Card';

export default function TradeHistory() {
  const { user } = useSupabase();
  const { trades, loading, refresh } = useTrades(user?.id);

  if (loading) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full mx-auto" />
          <p className="text-gray-400 mt-4">Loading trades...</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">Trade History</h2>
        <button
          onClick={refresh}
          className="text-gray-400 hover:text-white transition-colors"
          title="Refresh"
        >
          <FiRefreshCw size={20} />
        </button>
      </div>

      {trades.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-6xl mb-4">📊</div>
          <p className="text-gray-400">No trades yet</p>
          <p className="text-gray-500 text-sm mt-2">
            Start the bot to begin trading
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-gray-400 border-b border-slate-700">
                <th className="pb-3 font-semibold">Type</th>
                <th className="pb-3 font-semibold">Pair</th>
                <th className="pb-3 font-semibold">Amount</th>
                <th className="pb-3 font-semibold">P/L</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Time</th>
                <th className="pb-3 font-semibold">TX</th>
              </tr>
            </thead>
            <tbody>
              {trades.map((trade) => (
                <tr 
                  key={trade.id} 
                  className="border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors"
                >
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      trade.trade_type === 'BUY' 
                        ? 'bg-green-500/20 text-green-400' 
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {trade.trade_type}
                    </span>
                  </td>
                  <td className="text-white font-mono text-sm">
                    {trade.token_from}/{trade.token_to}
                  </td>
                  <td className="text-white">
                    {formatNumber(trade.amount_in, 4)}
                  </td>
                  <td className={`font-semibold ${
                    (trade.profit_loss || 0) > 0 ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {trade.profit_loss ? formatPercent(trade.profit_loss) : '-'}
                  </td>
                  <td>
                    <span className={`text-sm ${
                      trade.status === 'SUCCESS' ? 'text-green-400' :
                      trade.status === 'FAILED' ? 'text-red-400' :
                      'text-yellow-400'
                    }`}>
                      {trade.status}
                    </span>
                  </td>
                  <td className="text-gray-400 text-sm">
                    {formatTimeAgo(trade.created_at)}
                  </td>
                  <td>
                    <a
                      href={`https://explorer.somnia.network/tx/${trade.tx_hash}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-400 hover:text-primary-300 transition-colors"
                    >
                      <FiExternalLink size={16} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}