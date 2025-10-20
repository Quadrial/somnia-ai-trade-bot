import { useAppKit, useAppKitAccount, useDisconnect } from '@reown/appkit/react';
import { FiWallet, FiLogOut, FiCopy, FiCheck } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { shortenAddress } from '@/utils/formatters';
import { copyToClipboard } from '@/utils/helpers';

export default function WalletButton() {
  const { open } = useAppKit();
  const { address, isConnected } = useAppKitAccount();
  const { disconnect } = useDisconnect();
  const [copied, setCopied] = useState(false);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    if (isConnected && address) {
      syncWalletToSupabase(address);
    }
  }, [isConnected, address]);

  const syncWalletToSupabase = async (walletAddress: string) => {
    setSyncing(true);
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user) {
        await supabase
          .from('profiles')
          .upsert({
            id: user.id,
            wallet_address: walletAddress,
            updated_at: new Date().toISOString(),
          });
        console.log('✅ Wallet synced to Supabase');
      }
    } catch (error) {
      console.error('Error syncing wallet:', error);
    } finally {
      setSyncing(false);
    }
  };

  const handleCopy = async () => {
    if (!address) return;
    const success = await copyToClipboard(address);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleConnect = () => {
    open();
  };

  const handleDisconnect = () => {
    disconnect();
  };

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <div className="bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white font-mono text-sm">
              {shortenAddress(address)}
            </span>
          </div>
          
          <button
            onClick={handleCopy}
            className="text-gray-400 hover:text-white transition-colors"
            title="Copy address"
          >
            {copied ? <FiCheck size={16} /> : <FiCopy size={16} />}
          </button>
        </div>
        
        <button
          onClick={handleDisconnect}
          className="bg-red-500/10 hover:bg-red-500/20 text-red-500 p-2 rounded-lg transition-all"
          title="Disconnect"
        >
          <FiLogOut size={18} />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="btn-primary flex items-center gap-2"
      disabled={syncing}
    >
      <FiWallet size={18} />
      {syncing ? 'Syncing...' : 'Connect Wallet'}
    </button>
  );
}