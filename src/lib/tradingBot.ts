import { BotSettings, Trade } from '@/types';
import { rubicTrading } from './rubicTrading';
import { createTrade, updateTrade } from './supabase';
import { BOT_CONFIG, SUPPORTED_TOKENS } from '@/config/constants';

export class TradingBot {
  private settings: BotSettings;
  private isRunning: boolean = false;
  private intervalId?: NodeJS.Timeout;
  private rubic = rubicTrading;

  constructor(settings: BotSettings) {
    this.settings = settings;
    this.initializeRubic();
  }

  async initializeRubic() {
    await this.rubic.initialize();
    console.log('✅ Rubic SDK initialized for Somnia Network');
  }

  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    console.log('🤖 Trading bot started on Somnia Network');
    
    // Monitor prices at configured interval
    this.intervalId = setInterval(() => {
      this.checkPricesAndTrade();
    }, BOT_CONFIG.PRICE_CHECK_INTERVAL);
    
    // Initial check
    this.checkPricesAndTrade();
  }

  stop() {
    if (!this.isRunning) return;
    
    this.isRunning = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    console.log('🛑 Trading bot stopped');
  }

  private async checkPricesAndTrade() {
    try {
      console.log('🔍 Checking prices on Somnia Network...');
      
      // Get token addresses
      const somniaToken = SUPPORTED_TOKENS.find(t => t.symbol === 'SOMNIA')!;
      const usdtToken = SUPPORTED_TOKENS.find(t => t.symbol === 'USDT')!;

      // Check for arbitrage opportunities
      const arbitrage = await this.rubic.findArbitrageOpportunity(
        somniaToken.address,
        usdtToken.address,
        this.settings.max_trade_amount.toString()
      );

      if (arbitrage && arbitrage.profit > this.settings.min_profit_percent) {
        console.log(`💰 Arbitrage opportunity found! Profit: ${arbitrage.profit.toFixed(2)}%`);
        await this.executeArbitrage(arbitrage.path);
        return;
      }

      // Regular trading logic
      const quote = await this.rubic.getOnChainQuote(
        somniaToken.address,
        usdtToken.address,
        this.settings.max_trade_amount.toString()
      );

      if (quote && this.shouldTrade(quote)) {
        await this.executeTrade(quote);
      }
    } catch (error) {
      console.error('❌ Error in trading loop:', error);
    }
  }

  private shouldTrade(quote: any): boolean {
    // Implement your trading logic
    const priceImpact = Math.abs(quote.priceImpact);
    
    // Don't trade if price impact is too high
    if (priceImpact > 5) {
      console.log('⚠️ Price impact too high:', priceImpact);
      return false;
    }

    // Add more trading conditions here
    // For example: technical indicators, market conditions, etc.
    
    return true;
  }

  private async executeTrade(quote: any) {
    try {
      console.log('🚀 Executing trade on Somnia Network...');
      
      // Create trade record
      const trade = await createTrade({
        user_id: this.settings.user_id,
        tx_hash: '', // Will update after execution
        token_from: quote.fromToken.symbol,
        token_to: quote.toToken.symbol,
        amount_in: parseFloat(quote.fromAmount),
        amount_out: parseFloat(quote.toAmount),
        dex_used: quote.provider,
        trade_type: 'BUY',
        status: 'PENDING',
      });

      // Execute the trade
      const txHash = await this.rubic.executeTrade(
        quote.fromToken.address,
        quote.toToken.address,
        quote.fromAmount
      );

      if (txHash) {
        // Update trade with success
        await updateTrade(trade.id, {
          tx_hash: txHash,
          status: 'SUCCESS',
          amount_out: parseFloat(quote.toAmount),
          profit_loss: this.calculateProfitLoss(quote),
        });
        
        console.log('✅ Trade executed successfully:', txHash);
        console.log(`Explorer: ${this.getExplorerLink(txHash)}`);
      } else {
        // Update trade with failure
        await updateTrade(trade.id, {
          status: 'FAILED',
        });
        
        console.log('❌ Trade execution failed');
      }
    } catch (error) {
      console.error('❌ Error executing trade:', error);
    }
  }

  private async executeArbitrage(path: string[]) {
    console.log('💱 Executing arbitrage trade on path:', path.join(' -> '));
    // Implement arbitrage execution
    // This would execute multiple trades in sequence
  }

  private calculateProfitLoss(quote: any): number {
    // Implement P&L calculation based on your strategy
    return 0;
  }

  private getExplorerLink(txHash: string): string {
    const baseUrl = somniaChain.blockExplorers.default.url;
    return `${baseUrl}/tx/${txHash}`;
  }

  updateSettings(newSettings: Partial<BotSettings>) {
    this.settings = { ...this.settings, ...newSettings };
  }
}