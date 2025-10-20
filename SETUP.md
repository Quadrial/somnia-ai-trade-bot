# Somnia AI Trading Bot - Setup Guide

## Performance Issues Fixed

This project had several performance issues that have been resolved:

1. **Missing Environment Variables** - The app was failing to load due to missing required environment variables
2. **No Error Boundaries** - Errors were causing the entire app to crash
3. **No Lazy Loading** - All components were loaded at once, causing slow initial load
4. **Inefficient Re-renders** - Hooks were causing unnecessary API calls and re-renders
5. **Suboptimal Vite Configuration** - Build and dev server settings were not optimized

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Create Environment Variables**
   Create a `.env.local` file in the root directory with the following variables:

   ```env
   # WalletConnect/Reown Configuration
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
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

## Performance Optimizations Applied

### 1. Environment Variable Management
- Created centralized environment configuration (`src/config/env.ts`)
- Added fallback values for development
- Added warnings for missing required variables

### 2. React Performance Optimizations
- **Lazy Loading**: Pages are now loaded on-demand
- **Error Boundaries**: Added error boundaries to prevent app crashes
- **Memoization**: Optimized hooks to prevent unnecessary re-renders
- **Loading States**: Added proper loading indicators

### 3. Vite Configuration Optimizations
- **Pre-bundling**: Added common dependencies to optimizeDeps
- **Code Splitting**: Manual chunks for better caching
- **Build Optimization**: Improved build settings for production
- **HMR**: Disabled error overlay for better development experience

### 4. API Optimization
- **Memoized Dependencies**: Prevent unnecessary API calls
- **Error Handling**: Better error handling in hooks
- **Loading States**: Proper loading states throughout the app

## Troubleshooting

### App Not Loading
1. Check if all required environment variables are set
2. Check browser console for errors
3. Ensure you're using a supported browser

### Slow Performance
1. Check network tab for failed API calls
2. Verify environment variables are correctly set
3. Clear browser cache and restart dev server

### Build Issues
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Check for TypeScript errors with `npm run lint`

## Development Tips

- The app will work with demo values for development
- Check browser console for warnings about missing environment variables
- Use React DevTools to monitor component re-renders
- Use Network tab to monitor API calls

## Production Deployment

1. Set all environment variables in your deployment platform
2. Run `npm run build` to create production build
3. Deploy the `dist` folder to your hosting platform

## Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify all environment variables are set correctly
3. Ensure you're using the latest version of Node.js (18+)
