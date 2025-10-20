#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envTemplate = `# WalletConnect/Reown Configuration
VITE_REOWN_PROJECT_ID=your_reown_project_id_here

# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# Chain Configuration
VITE_CHAIN_ID=50312
VITE_TRADING_CONTRACT_ADDRESS=your_trading_contract_address_here
VITE_DEFAULT_SLIPPAGE=1

# API Keys
VITE_DEXSCREENER_API=https://api.dexscreener.com/latest
VITE_1INCH_API_KEY=your_1inch_api_key_here
VITE_RUBIC_API_KEY=your_rubic_api_key_here
`;

const envPath = path.join(__dirname, '..', '.env.local');

if (!fs.existsSync(envPath)) {
  fs.writeFileSync(envPath, envTemplate);
  console.log('✅ Created .env.local file with template values');
  console.log('📝 Please update the values in .env.local with your actual API keys');
} else {
  console.log('⚠️  .env.local already exists');
  console.log('📝 Please check if all required variables are set');
}

console.log('\n🔧 Required Environment Variables:');
console.log('1. VITE_REOWN_PROJECT_ID - Get from https://cloud.reown.com/');
console.log('2. VITE_SUPABASE_URL - Get from your Supabase project');
console.log('3. VITE_SUPABASE_ANON_KEY - Get from your Supabase project');
console.log('\n📚 See SETUP.md for detailed instructions');
