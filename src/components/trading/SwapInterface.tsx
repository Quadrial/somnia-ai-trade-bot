import { useState } from 'react';
import { FiArrowDown } from 'react-icons/fi';
import Button from '../ui/Button';
import Card from '../ui/Card';

export default function SwapInterface() {
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSwap = async () => {
    setLoading(true);
    try {
      // TODO: Implement actual swap logic
      console.log('Swapping...', { fromAmount, toAmount });
      await new Promise(resolve => setTimeout(resolve, 2000));
    } catch (error) {
      console.error('Swap failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <h3 className="text-xl font-bold text-white mb-6">Manual Swap</h3>
      
      <div className="space-y-4">
        {/* From Token */}
        <div className="bg-slate-900 rounded-lg p-4">
          <label className="text-gray-400 text-sm mb-2 block">From</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="0.0"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
              className="flex-1 bg-transparent text-white text-2xl outline-none"
            />
            <div className="bg-slate-800 px-4 py-2 rounded-lg">
              <span className="text-white font-semibold">SOMNIA</span>
            </div>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="flex justify-center">
          <div className="bg-slate-900 p-2 rounded-lg">
            <FiArrowDown size={20} className="text-gray-400" />
          </div>
        </div>

        {/* To Token */}
        <div className="bg-slate-900 rounded-lg p-4">
          <label className="text-gray-400 text-sm mb-2 block">To (estimated)</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="0.0"
              value={toAmount}
              onChange={(e) => setToAmount(e.target.value)}
              className="flex-1 bg-transparent text-white text-2xl outline-none"
            />
            <div className="bg-slate-800 px-4 py-2 rounded-lg">
              <span className="text-white font-semibold">USDT</span>
            </div>
          </div>
        </div>

        {/* Swap Button */}
        <Button
          onClick={handleSwap}
          isLoading={loading}
          disabled={!fromAmount || parseFloat(fromAmount) <= 0}
          className="w-full"
        >
          {loading ? 'Swapping...' : 'Swap'}
        </Button>

        {/* Info */}
        <div className="text-sm text-gray-400 space-y-1">
          <div className="flex justify-between">
            <span>Rate</span>
            <span>1 SOMNIA = 0.10 USDT</span>
          </div>
          <div className="flex justify-between">
            <span>Slippage</span>
            <span>1%</span>
          </div>
          <div className="flex justify-between">
            <span>Gas Fee</span>
            <span>~\$0.01</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
