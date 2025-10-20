import axios from 'axios';
import { TokenPrice, SwapQuote } from '@/types';
import { ENV } from '@/config/env';

const DEXSCREENER_API = ENV.DEXSCREENER_API;
const ONEINCH_API_KEY = ENV.ONEINCH_API_KEY;

export const getTokenPrice = async (
  tokenAddress: string,
  chain = 'somnia'
): Promise<TokenPrice | null> => {
  try {
    const response = await axios.get(
      `${DEXSCREENER_API}/tokens/${tokenAddress}`
    );
    
    const pair = response.data.pairs?.find((p: any) => 
      p.chainId?.toLowerCase() === chain.toLowerCase()
    );
    
    if (!pair) return null;
    
    return {
      address: tokenAddress,
      symbol: pair.baseToken?.symbol || 'UNKNOWN',
      price: parseFloat(pair.priceUsd || 0),
      priceChange24h: parseFloat(pair.priceChange?.h24 || 0),
      volume24h: parseFloat(pair.volume?.h24 || 0),
      liquidity: parseFloat(pair.liquidity?.usd || 0),
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    console.error('Error fetching token price:', error);
    return null;
  }
};

export const get1inchQuote = async (
  fromToken: string,
  toToken: string,
  amount: string,
  chainId: number
): Promise<SwapQuote | null> => {
  try {
    const response = await axios.get(
      `https://api.1inch.dev/swap/v5.2/${chainId}/quote`,
      {
        params: {
          src: fromToken,
          dst: toToken,
          amount: amount,
        },
        headers: {
          Authorization: `Bearer ${ONEINCH_API_KEY}`,
        },
      }
    );
    
    return {
      fromToken,
      toToken,
      fromAmount: amount,
      toAmount: response.data.toAmount,
      dex: '1inch',
      gasEstimate: response.data.estimatedGas,
      priceImpact: parseFloat(response.data.priceImpact || 0),
    };
  } catch (error) {
    console.error('Error getting 1inch quote:', error);
    return null;
  }
};

export const getMultipleTokenPrices = async (
  tokenAddresses: string[]
): Promise<TokenPrice[]> => {
  const promises = tokenAddresses.map(addr => getTokenPrice(addr));
  const results = await Promise.all(promises);
  return results.filter(Boolean) as TokenPrice[];
};

export const calculatePriceChange = (
  currentPrice: number,
  previousPrice: number
): number => {
  if (previousPrice === 0) return 0;
  return ((currentPrice - previousPrice) / previousPrice) * 100;
};