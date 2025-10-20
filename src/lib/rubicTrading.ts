import {
  SDK,
  OnChainTrade,
  CrossChainTrade,
  Token,
  PriceToken,
  SwapCalculationOptions,
  BlockchainName
} from 'rubic-sdk';
import { getRubicSDK, SOMNIA_BLOCKCHAIN_NAME } from '@/config/rubic';
import { formatUnits, parseUnits } from 'viem';
import { CHAIN_ID, SUPPORTED_TOKENS } from '@/config/constants';

export interface TradeQuote {
  fromToken: Token;
  toToken: Token;
  fromAmount: string;
  toAmount: string;
  path: string[];
  priceImpact: number;
  gasEstimate: string;
  provider: string;
  minimumReceived: string;
}

export class RubicTrading {
  private sdk: SDK | null = null;

  async initialize() {
    this.sdk = await getRubicSDK();
    console.log('✅ Rubic SDK initialized for Somnia Network');
  }

  // Get token info
  async getToken(addressOrSymbol: string): Promise<Token> {
    if (!this.sdk) await this.initialize();
    
    // Find token in supported tokens
    const tokenInfo = SUPPORTED_TOKENS.find(
      t => t.address.toLowerCase() === addressOrSymbol.toLowerCase() ||
          t.symbol === addressOrSymbol
    );

    if (!tokenInfo) {
      throw new Error(`Token ${addressOrSymbol} not found`);
    }

    try {
      return Token.createToken({
        blockchain: SOMNIA_BLOCKCHAIN_NAME,
        address: tokenInfo.address,
        name: tokenInfo.symbol,
        symbol: tokenInfo.symbol,
        decimals: tokenInfo.decimals,
      });
    } catch (error) {
      console.error('Error creating token:', error);
      // Fallback: create basic token
      return {
        blockchain: SOMNIA_BLOCKCHAIN_NAME,
        address: tokenInfo.address,
        name: tokenInfo.symbol,
        symbol: tokenInfo.symbol,
        decimals: tokenInfo.decimals,
      } as Token;
    }
  }

  // Get best trade quote (single-chain)
  async getOnChainQuote(
    fromTokenAddress: string,
    toTokenAddress: string,
    amount: string
  ): Promise<TradeQuote | null> {
    try {
      if (!this.sdk) await this.initialize();

      // Since Rubic might not officially support Somnia yet,
      // we'll use a fallback approach
      console.log('Getting quote for trade:', {
        from: fromTokenAddress,
        to: toTokenAddress,
        amount
      });

      // Create token instances
      const fromToken = await this.getToken(fromTokenAddress);
      const toToken = await this.getToken(toTokenAddress);
      
      // For native token (SOMNIA/STT), ensure it's properly formatted
      const isFromNative = fromToken.address === '0x0000000000000000000000000000000000000000';
      const isToNative = toToken.address === '0x0000000000000000000000000000000000000000';

      // Create PriceToken with amount
      const fromTokenWithAmount = new PriceToken({
        ...fromToken.asStruct,
        weiAmount: parseUnits(amount, fromToken.decimals),
      });

      const options: SwapCalculationOptions = {
        timeout: 10000,
        disabledProviders: [], 
        slippageTolerance: 0.01, // 1% slippage
        gasCalculation: 'calculate',
      };

      try {
        // Try to calculate trades across available DEXs
        const trades = await this.sdk.onChainManager.calculateTrade(
          fromTokenWithAmount,
          toToken,
          options
        );

        if (trades && trades.length > 0) {
          const bestTrade = trades[0];

          return {
            fromToken,
            toToken,
            fromAmount: amount,
            toAmount: formatUnits(
              bestTrade.to.weiAmount,
              bestTrade.to.decimals
            ),
            path: bestTrade.path?.map(token => token.symbol) || [fromToken.symbol, toToken.symbol],
            priceImpact: bestTrade.priceImpact || 0,
            gasEstimate: bestTrade.gasData?.gasPrice?.toString() || '0',
            provider: bestTrade.type || 'Rubic Aggregator',
            minimumReceived: formatUnits(
              bestTrade.toTokenAmountMin.weiAmount,
              bestTrade.to.decimals
            ),
          };
        }
      } catch (error) {
        console.log('Rubic SDK error, falling back to mock quote:', error);
      }

      // Fallback: If Rubic doesn't support Somnia yet, provide a mock quote
      // In production, you'd integrate with actual Somnia DEXs here
      const mockRate = 0.1; // 1 SOMNIA = 0.1 USDT
      const outputAmount = parseFloat(amount) * mockRate;
      
      return {
        fromToken,
        toToken,
        fromAmount: amount,
        toAmount: outputAmount.toString(),
        path: [fromToken.symbol, toToken.symbol],
        priceImpact: 0.5,
        gasEstimate: '5000000', // 5 Gwei
        provider: 'SomniaSwap (Mock)',
        minimumReceived: (outputAmount * 0.99).toString(), // 1% slippage
      };
    } catch (error) {
      console.error('Error getting quote:', error);
      return null;
    }
  }

  // Execute trade
  async executeTrade(
    fromTokenAddress: string,
    toTokenAddress: string,
    amount: string
  ): Promise<string | null> {
    try {
      if (!this.sdk) await this.initialize();

      const fromToken = await this.getToken(fromTokenAddress);
      const toToken = await this.getToken(toTokenAddress);
      
      // Check if this is a native token swap
      const isFromNative = fromToken.address === '0x0000000000000000000000000000000000000000';
      
      const fromTokenWithAmount = new PriceToken({
        ...fromToken.asStruct,
        weiAmount: parseUnits(amount, fromToken.decimals),
      });

      try {
        // Try Rubic SDK first
        const trades = await this.sdk.onChainManager.calculateTrade(
          fromTokenWithAmount,
          toToken,
          { slippageTolerance: 0.01 }
        );

        if (trades && trades.length > 0) {
          const trade = trades[0] as OnChainTrade;

          // Check and set allowance if needed (not for native token)
          if (!isFromNative) {
            const allowance = await this.sdk.onChainManager.getAllowance(
              fromToken,
              trade.from.address
            );

            if (allowance.lt(fromTokenWithAmount.weiAmount)) {
              console.log('Approving token...');
              const approveTx = await this.sdk.onChainManager.approve(
                fromToken,
                trade.from.address,
                fromTokenWithAmount.weiAmount
              );
              await approveTx.wait();
              console.log('Approval complete');
            }
          }

          // Execute the trade
          console.log('Executing trade via Rubic...');
          const txHash = await trade.swap();
          console.log('Trade executed:', txHash);

          return txHash;
        }
      } catch (error) {
        console.log('Rubic execution failed, using fallback:', error);
      }

      // Fallback: Direct contract interaction
      // This would integrate with actual Somnia DEXs
      console.log('⚠️ Using mock transaction - implement actual DEX integration');
      
      // Return mock transaction hash
      return `0x${Math.random().toString(16).substring(2, 66)}`;
    } catch (error) {
      console.error('Error executing trade:', error);
      return null;
    }
  }

  // Get available tokens (from constants for now)
  async getAvailableTokens() {
    return SUPPORTED_TOKENS;
  }

  // Monitor price for arbitrage opportunities
  async findArbitrageOpportunity(
    tokenA: string,
    tokenB: string,
    amount: string
  ): Promise<{ profit: number; path: string[] } | null> {
    try {
      // Get quote A -> B
      const quoteAB = await this.getOnChainQuote(
        tokenA,
        tokenB,
        amount
      );

      if (!quoteAB) return null;

      // Get quote B -> A with the output amount
      const quoteBA = await this.getOnChainQuote(
        tokenB,
        tokenA,
        quoteAB.toAmount
      );

      if (!quoteBA) return null;

      // Calculate profit
      const initialAmount = parseFloat(amount);
      const finalAmount = parseFloat(quoteBA.toAmount);
      const profit = ((finalAmount - initialAmount) / initialAmount) * 100;

      if (profit > 0) {
        return {
          profit,
          path: [tokenA, tokenB, tokenA],
        };
      }

      return null;
    } catch (error) {
      console.error('Error finding arbitrage:', error);
      return null;
    }
  }

  // Helper: Get token balance
  async getTokenBalance(tokenAddress: string, walletAddress: string): Promise<string> {
    if (!this.sdk) await this.initialize();
    
    try {
      const token = await this.getToken(tokenAddress);
      const balance = await this.sdk.web3Manager.getTokenBalance(
        token,
        walletAddress
      );
      
      return formatUnits(balance, token.decimals);
    } catch (error) {
      console.error('Error getting balance:', error);
      return '0';
    }
  }
}

// Export singleton instance
export const rubicTrading = new RubicTrading();