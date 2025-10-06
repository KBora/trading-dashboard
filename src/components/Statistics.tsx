import { useMemo, CSSProperties } from 'react';
import { Trade, TradeStatistics } from '../types/trade';

/**
 * Statistics Component
 *
 * Displays real-time aggregated metrics from trade data
 *
 * Demonstrates:
 * - useMemo for expensive calculations (aggregations)
 * - Derived state (computed from props)
 * - Performance optimization for live data
 */

interface StatisticsProps {
  trades: Trade[];
}

function Statistics({ trades }: StatisticsProps) {
  /**
   * Calculate statistics using useMemo
   * This prevents recalculation on every render
   * Only recalculates when 'trades' array changes
   *
   * Similar to Angular: computed properties or pipe transforms
   */
  const stats: TradeStatistics = useMemo(() => {
    if (trades.length === 0) {
      return {
        totalTrades: 0,
        totalVolume: 0,
        avgPrice: 0,
        totalValue: 0,
        symbolCount: 0,
        buyCount: 0,
        sellCount: 0,
        topSymbol: null,
      };
    }

    // Calculate aggregates
    let totalVolume = 0;
    let totalValue = 0;
    let priceSum = 0;
    let buyCount = 0;
    let sellCount = 0;
    const symbolCounts: Record<string, number> = {};

    trades.forEach(trade => {
      totalVolume += trade.volume;
      const tradeValue = trade.price * trade.volume;
      totalValue += tradeValue;
      priceSum += trade.price;

      if (trade.side === 'BUY') buyCount++;
      if (trade.side === 'SELL') sellCount++;

      // Count trades per symbol
      symbolCounts[trade.symbol] = (symbolCounts[trade.symbol] || 0) + 1;
    });

    // Find most traded symbol
    const topSymbol = Object.entries(symbolCounts)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      totalTrades: trades.length,
      totalVolume,
      avgPrice: priceSum / trades.length,
      totalValue,
      symbolCount: Object.keys(symbolCounts).length,
      buyCount,
      sellCount,
      topSymbol: topSymbol ? topSymbol[0] : null,
      topSymbolCount: topSymbol ? topSymbol[1] : 0,
    };
  }, [trades]); // Dependency: only recalculate when trades changes

  /**
   * Format large numbers with abbreviations
   */
  const formatLargeNumber = (num: number): string => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(2)}M`;
    }
    if (num >= 1000) {
      return `${(num / 1000).toFixed(2)}K`;
    }
    return num.toLocaleString('en-US');
  };

  /**
   * Format currency
   */
  const formatCurrency = (num: number): string => {
    return `$${formatLargeNumber(num)}`;
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {/* Total Trades */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Trades</div>
          <div style={styles.statValue}>{stats.totalTrades.toLocaleString()}</div>
        </div>

        {/* Total Volume */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Volume</div>
          <div style={styles.statValue}>{formatLargeNumber(stats.totalVolume)}</div>
        </div>

        {/* Average Price */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Avg Price</div>
          <div style={styles.statValue}>${stats.avgPrice.toFixed(2)}</div>
        </div>

        {/* Total Value */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Total Value</div>
          <div style={styles.statValue}>{formatCurrency(stats.totalValue)}</div>
        </div>

        {/* Symbol Count */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Symbols</div>
          <div style={styles.statValue}>{stats.symbolCount}</div>
        </div>

        {/* Buy/Sell Ratio */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Buy/Sell</div>
          <div style={styles.statValue}>
            <span style={{ color: '#22c55e' }}>{stats.buyCount}</span>
            {' / '}
            <span style={{ color: '#ef4444' }}>{stats.sellCount}</span>
          </div>
        </div>

        {/* Top Symbol */}
        {stats.topSymbol && (
          <div style={{ ...styles.statCard, ...styles.highlightCard }}>
            <div style={styles.statLabel}>Most Traded</div>
            <div style={styles.statValue}>
              {stats.topSymbol}
              <span style={styles.subValue}>({stats.topSymbolCount} trades)</span>
            </div>
          </div>
        )}

        {/* Trade Rate (trades per second) */}
        <div style={styles.statCard}>
          <div style={styles.statLabel}>Status</div>
          <div style={{ ...styles.statValue, fontSize: '14px' }}>
            <span style={{ color: '#22c55e' }}>● LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface Styles {
  container: CSSProperties;
  grid: CSSProperties;
  statCard: CSSProperties;
  highlightCard: CSSProperties;
  statLabel: CSSProperties;
  statValue: CSSProperties;
  subValue: CSSProperties;
}

const styles: Styles = {
  container: {
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
  },
  statCard: {
    backgroundColor: '#1e293b',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #334155',
    transition: 'transform 0.2s, box-shadow 0.2s',
  },
  highlightCard: {
    borderColor: '#3b82f6',
    backgroundColor: '#1e3a5f',
  },
  statLabel: {
    fontSize: '12px',
    fontWeight: '500',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '8px',
  },
  statValue: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#f1f5f9',
  },
  subValue: {
    fontSize: '12px',
    fontWeight: '400',
    color: '#94a3b8',
    marginLeft: '8px',
  },
};

export default Statistics;