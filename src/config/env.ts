// Environment configuration with validation
const required = (name: string, value?: string) => {
  console.log(`Checking ${name}:`, value); // Debug log
  
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  
  if (value === 'your_reown_project_id_here' || value === 'demo-project-id') {
    throw new Error(`Invalid value for ${name}: ${value}`);
  }
  
  return value;
};

// Validate URLs
const validateUrl = (url: string) => {
  try {
    new URL(url);
    return url;
  } catch {
    throw new Error(`Invalid URL: ${url}`);
  }
};

// Debug: Log environment variables being loaded
console.log('Loading env vars:', {
  REOWN_PROJECT_ID: import.meta.env.VITE_REOWN_PROJECT_ID,
});

// Make sure Vite env vars are available
if (typeof import.meta.env === 'undefined') {
  throw new Error('Vite environment variables are not available');
}

console.log('Available env vars:', Object.keys(import.meta.env));

export const ENV = {
  // WalletConnect/Reown Configuration
  REOWN_PROJECT_ID: required('VITE_REOWN_PROJECT_ID', import.meta.env.VITE_REOWN_PROJECT_ID),
  
  // Supabase Configuration
  SUPABASE_URL: validateUrl(required('VITE_SUPABASE_URL', import.meta.env.VITE_SUPABASE_URL)),
  SUPABASE_ANON_KEY: required('VITE_SUPABASE_ANON_KEY', import.meta.env.VITE_SUPABASE_ANON_KEY),
  
  // Chain Configuration
  CHAIN_ID: parseInt(import.meta.env.VITE_CHAIN_ID || '50312'),
  TRADING_CONTRACT_ADDRESS: import.meta.env.VITE_TRADING_CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
  DEFAULT_SLIPPAGE: parseFloat(import.meta.env.VITE_DEFAULT_SLIPPAGE || '1'),
  
  // API Keys
  DEXSCREENER_API: import.meta.env.VITE_DEXSCREENER_API || 'https://api.dexscreener.com/latest',
  ONEINCH_API_KEY: import.meta.env.VITE_1INCH_API_KEY || '',
  
  // Development flags
  IS_DEV: import.meta.env.DEV,
  IS_PROD: import.meta.env.PROD,
};

// Check for required environment variables in development
if (ENV.IS_DEV) {
  const requiredVars = [
    'VITE_REOWN_PROJECT_ID',
    'VITE_SUPABASE_URL',
    'VITE_SUPABASE_ANON_KEY',
  ];
  
  const missingVars = requiredVars.filter(varName => !import.meta.env[varName]);
  
  if (missingVars.length > 0) {
    console.warn('⚠️ Missing environment variables:', missingVars.join(', '));
    console.warn('Please create a .env.local file with the required variables.');
  }
}
