# 🤖 Somnia AI Trading Bot

AI-powered decentralized trading platform built on Somnia Network.

## 🚀 Features

- ✅ AI-driven automated trading
- ✅ Multi-DEX integration (1inch, Rubic, SomniaSwap)
- ✅ Social login (Email, Google, GitHub, Discord)
- ✅ Real-time price monitoring
- ✅ Portfolio analytics
- ✅ Stop-loss & take-profit automation
- ✅ Supabase backend integration

## 📦 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Web3**: Reown AppKit + Wagmi + Viem
- **Backend**: Supabase
- **Blockchain**: Somnia Network (EVM)
- **APIs**: DexScreener, 1inch

## 🛠️ Setup

### 1. Clone & Install
\`\`\`bash
git clone <your-repo>
cd somnia-trading-bot
npm install
\`\`\`

### 2. Environment Variables
Create \`.env\` file:
\`\`\`bash
# Get from https://cloud.reown.com
VITE_REOWN_PROJECT_ID=your_project_id

# Get from https://supabase.com
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key

# Blockchain
VITE_SOMNIA_RPC_URL=https://rpc.somnia.network
VITE_CHAIN_ID=1000

# APIs
VITE_1INCH_API_KEY=your_api_key
\`\`\`

### 3. Setup Supabase
Run the SQL schema from previous messages in Supabase SQL Editor.

### 4. Run Development Server
\`\`\`bash
npm run dev
\`\`\`

## 📚 Project Structure

\`\`\`
src/
├── components/     # React components
├── config/         # App configuration
├── hooks/          # Custom hooks
├── lib/            # Utilities & integrations
├── pages/          # Route pages
├── types/          # TypeScript types
└── utils/          # Helper functions
\`\`\`

## 🔐 Security Notes

- Never commit `.env` file
- Test with small amounts first
- Set appropriate stop-loss limits
- Monitor bot performance regularly

## 📝 License

MIT License