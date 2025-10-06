import { useMemo, CSSProperties } from 'react';
import { Trade } from '../types/trade';

/**
 * TradeTable Component
 *
 * Displays real-time trading data with performance optimization
 *
 * Performance patterns demonstrated:
 * 1. Simple virtualization (showing latest 100 rows)
 * 2. useMemo for expensive operations
 * 3. Minimal re-renders
 *
 * Note: For production with 1000+ rows, use react-window library
 * This simplified version demonstrates core concepts
 */

interface TradeTableProps {
  trades: Trade[];
}

function TradeTable({ trades }: TradeTableProps) {
  /**
   * Limit displayed trades for performance
   * In production: Use react-window's FixedSizeList for true virtualization
   */
  const displayedTrades = useMemo(() => {
    return trades.slice(0, 100); // Show latest 100 trades
  }, [trades]);

  /**
   * Format price with 2 decimals
   */
  const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
  };

  /**
   * Format timestamp to readable time
   */
  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      fractionalSecondDigits: 3
    });
  };

  /**
   * Format volume with thousands separator
   */
  const formatVolume = (volume: number): string => {
    return volume.toLocaleString('en-US');
  };

  /**
   * Get color for buy/sell side
   */
  const getSideColor = (side: 'BUY' | 'SELL'): string => {
    return side === 'BUY' ? '#22c55e' : '#ef4444';
  };

  if (trades.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p>Waiting for trade data...</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.tableHeader}>
        <h2 style={styles.tableTitle}>Live Trades</h2>
        {trades.length > 100 && (
          <span style={styles.limitNote}>
            Showing latest 100 of {trades.length} trades
          </span>
        )}
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.th}>Time</th>
              <th style={styles.th}>Symbol</th>
              <th style={styles.th}>Side</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Price</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Volume</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Value</th>
            </tr>
          </thead>
          <tbody>
            {displayedTrades.map((trade) => (
              <tr
                key={trade.id}
                style={styles.row}
              >
                <td style={styles.td}>
                  <span style={styles.timeCell}>
                    {formatTime(trade.timestamp)}
                  </span>
                </td>
                <td style={styles.td}>
                  <span style={styles.symbolCell}>
                    {trade.symbol}
                  </span>
                </td>
                <td style={styles.td}>
                  <span
                    style={{
                      ...styles.sideCell,
                      color: getSideColor(trade.side)
                    }}
                  >
                    {trade.side}
                  </span>
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  {formatPrice(trade.price)}
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  {formatVolume(trade.volume)}
                </td>
                <td style={{ ...styles.td, textAlign: 'right' }}>
                  {formatPrice(trade.price * trade.volume)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface Styles {
  container: CSSProperties;
  tableHeader: CSSProperties;
  tableTitle: CSSProperties;
  limitNote: CSSProperties;
  emptyState: CSSProperties;
  tableWrapper: CSSProperties;
  table: CSSProperties;
  headerRow: CSSProperties;
  th: CSSProperties;
  row: CSSProperties;
  td: CSSProperties;
  timeCell: CSSProperties;
  symbolCell: CSSProperties;
  sideCell: CSSProperties;
}

const styles: Styles = {
  container: {
    marginTop: '20px',
  },
  tableHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
  },
  tableTitle: {
    margin: 0,
    fontSize: '20px',
    color: '#f1f5f9',
  },
  limitNote: {
    fontSize: '12px',
    color: '#94a3b8',
    fontStyle: 'italic',
  },
  emptyState: {
    padding: '40px',
    textAlign: 'center',
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    color: '#94a3b8',
  },
  tableWrapper: {
    backgroundColor: '#1e293b',
    borderRadius: '8px',
    overflow: 'auto',
    maxHeight: '600px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
  },
  headerRow: {
    backgroundColor: '#334155',
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  th: {
    padding: '12px 16px',
    textAlign: 'left',
    fontWeight: '600',
    color: '#cbd5e1',
    borderBottom: '2px solid #475569',
  },
  row: {
    borderBottom: '1px solid #334155',
    transition: 'background-color 0.15s',
    cursor: 'pointer',
  },
  td: {
    padding: '10px 16px',
    color: '#e2e8f0',
  },
  timeCell: {
    fontFamily: 'monospace',
    fontSize: '12px',
    color: '#94a3b8',
  },
  symbolCell: {
    fontWeight: '600',
    fontSize: '13px',
  },
  sideCell: {
    fontWeight: '600',
    fontSize: '12px',
  },
};

export default TradeTable;
