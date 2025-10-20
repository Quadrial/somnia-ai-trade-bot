import React, { useEffect, useState } from 'react';
import { FiCheckCircle, FiXCircle, FiAlertCircle } from 'react-icons/fi';

interface HealthStatus {
  environment: 'ok' | 'warning' | 'error';
  wallet: 'ok' | 'warning' | 'error';
  supabase: 'ok' | 'warning' | 'error';
  apis: 'ok' | 'warning' | 'error';
}

export default function HealthCheck() {
  const [status, setStatus] = useState<HealthStatus>({
    environment: 'warning',
    wallet: 'warning',
    supabase: 'warning',
    apis: 'warning',
  });

  useEffect(() => {
    // Check environment variables
    const envStatus = checkEnvironmentVariables();
    
    // Check if wallet connection is available
    const walletStatus = checkWalletConnection();
    
    // Check Supabase connection
    const supabaseStatus = checkSupabaseConnection();
    
    // Check API availability
    const apisStatus = checkAPIs();

    setStatus({
      environment: envStatus,
      wallet: walletStatus,
      supabase: supabaseStatus,
      apis: apisStatus,
    });
  }, []);

  const checkEnvironmentVariables = (): 'ok' | 'warning' | 'error' => {
    const requiredVars = [
      'VITE_REOWN_PROJECT_ID',
      'VITE_SUPABASE_URL',
      'VITE_SUPABASE_ANON_KEY',
    ];
    
    const missingVars = requiredVars.filter(varName => !import.meta.env[varName]);
    
    if (missingVars.length === 0) return 'ok';
    if (missingVars.length < requiredVars.length) return 'warning';
    return 'error';
  };

  const checkWalletConnection = (): 'ok' | 'warning' | 'error' => {
    try {
      // Check if wallet providers are available
      if (typeof window !== 'undefined' && window.ethereum) {
        return 'ok';
      }
      return 'warning';
    } catch {
      return 'error';
    }
  };

  const checkSupabaseConnection = (): 'ok' | 'warning' | 'error' => {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
    
    if (supabaseUrl && supabaseKey && 
        supabaseUrl !== 'https://demo.supabase.co' && 
        supabaseKey !== 'demo-anon-key') {
      return 'ok';
    }
    return 'warning';
  };

  const checkAPIs = (): 'ok' | 'warning' | 'error' => {
    const dexApi = import.meta.env.VITE_DEXSCREENER_API;
    if (dexApi && dexApi.includes('dexscreener.com')) {
      return 'ok';
    }
    return 'warning';
  };

  const getStatusIcon = (status: 'ok' | 'warning' | 'error') => {
    switch (status) {
      case 'ok':
        return <FiCheckCircle className="text-green-500" size={16} />;
      case 'warning':
        return <FiAlertCircle className="text-yellow-500" size={16} />;
      case 'error':
        return <FiXCircle className="text-red-500" size={16} />;
    }
  };

  const getStatusText = (status: 'ok' | 'warning' | 'error') => {
    switch (status) {
      case 'ok':
        return 'Connected';
      case 'warning':
        return 'Demo Mode';
      case 'error':
        return 'Error';
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
      <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Environment</span>
          <div className="flex items-center gap-2">
            {getStatusIcon(status.environment)}
            <span className="text-sm text-gray-400">
              {getStatusText(status.environment)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Wallet</span>
          <div className="flex items-center gap-2">
            {getStatusIcon(status.wallet)}
            <span className="text-sm text-gray-400">
              {getStatusText(status.wallet)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300">Database</span>
          <div className="flex items-center gap-2">
            {getStatusIcon(status.supabase)}
            <span className="text-sm text-gray-400">
              {getStatusText(status.supabase)}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-300">APIs</span>
          <div className="flex items-center gap-2">
            {getStatusIcon(status.apis)}
            <span className="text-sm text-gray-400">
              {getStatusText(status.apis)}
            </span>
          </div>
        </div>
      </div>
      
      {status.environment === 'warning' && (
        <div className="mt-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-yellow-400 text-sm">
            ⚠️ Some environment variables are missing. The app is running in demo mode.
          </p>
        </div>
      )}
    </div>
  );
}
