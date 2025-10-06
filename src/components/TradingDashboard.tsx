import { useState, useEffect, useMemo, CSSProperties } from 'react';
import TradeTable from './TradeTable';
import Statistics from './Statistics';
import { Trade, ConnectionStatus } from '../types/trade';

const WS_URL = 'ws://localhost:8080';
const MAX_TRADES = 1000; // Keep last 1000 trades in memory

/**
 * Main Trading Dashboard Component
 *
 * Key React patterns for Angular developers:
 * - useState: Similar to Angular signals/state
 * - useEffect: Similar to ngOnInit/ngOnDestroy lifecycle
 * - useMemo: Similar to computed properties or pipe transforms
 */
function TradingDashboard() {
  // State management (like Angular component properties)
  const [trades, setTrades] = useState<Trade[]>([]);
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('disconnected');
  const [filterSymbol, setFilterSymbol] = useState<string>('');

  /**
   * WebSocket Connection Setup
   * useEffect with empty dependency array [] runs once on mount (like ngOnInit)
   * The return function runs on unmount (like ngOnDestroy)
   */
  useEffect(() => {
    console.log('🔌 Connecting to WebSocket server...');
    const ws = new WebSocket(WS_URL);

    ws.onopen = () => {
      console.log('✅ Connected to trading feed');
      setConnectionStatus('connected');
    };

    ws.onmessage = (event: MessageEvent) => {
      const newTrade: Trade = JSON.parse(event.data);

      // Performance pattern: Functional state update
      // Keep only last MAX_TRADES to prevent memory bloat
      setTrades(prevTrades => {
        const updated = [newTrade, ...prevTrades];
        return updated.slice(0, MAX_TRADES);
      });
    };

    ws.onerror = (error: Event) => {
      console.error('❌ WebSocket error:', error);
      setConnectionStatus('error');
    };

    ws.onclose = () => {
      console.log('🔌 Disconnected from trading feed');
      setConnectionStatus('disconnected');
    };

    // Cleanup function (called on component unmount)
    return () => {
      console.log('🧹 Cleaning up WebSocket connection');
      ws.close();
    };
  }, []); // Empty deps = run once on mount

  /**
   * Filtered Trades - useMemo for performance
   * useMemo caches the result and only recalculates when dependencies change
   * Similar to Angular pipes or computed properties
   */
  const filteredTrades = useMemo(() => {
    if (!filterSymbol) return trades;

    return trades.filter(trade =>
      trade.symbol.toLowerCase().includes(filterSymbol.toLowerCase())
    );
  }, [trades, filterSymbol]); // Only recalculate when trades or filterSymbol changes

  /**
   * Get unique symbols for filter dropdown
   */
  const availableSymbols = useMemo(() => {
    const symbols = Array.from(new Set(trades.map(t => t.symbol)));
    return symbols.sort();
  }, [trades]);

  /**
   * Connection status indicator
   */
  const getStatusColor = (): string => {
    switch (connectionStatus) {
      case 'connected': return '#22c55e';
      case 'disconnected': return '#ef4444';
      case 'error': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>Trading Dashboard</h1>
        <div style={styles.statusBar}>
          <div style={{ ...styles.statusIndicator, backgroundColor: getStatusColor() }} />
          <span style={styles.statusText}>
            {connectionStatus.toUpperCase()} | {trades.length} trades
          </span>
        </div>
      </div>

      {/* Filter Controls */}
      <div style={styles.controls}>
        <div style={styles.filterGroup}>
          <label style={styles.label}>Filter by Symbol:</label>
          <select
            value={filterSymbol}
            onChange={(e) => setFilterSymbol(e.target.value)}
            style={styles.select}
          >
            <option value="">All Symbols</option>
            {availableSymbols.map(symbol => (
              <option key={symbol} value={symbol}>{symbol}</option>
            ))}
          </select>
          {filterSymbol && (
            <button
              onClick={() => setFilterSymbol('')}
              style={styles.clearButton}
            >
              Clear
            </button>
          )}
        </div>
        <div style={styles.info}>
          Showing {filteredTrades.length} of {trades.length} trades
        </div>
      </div>

      {/* Statistics Panel */}
      <Statistics trades={filteredTrades} />

      {/* Trade Table */}
      <TradeTable trades={filteredTrades} />
    </div>
  );
}

interface Styles {
  container: CSSProperties;
  header: CSSProperties;
  title: CSSProperties;
  statusBar: CSSProperties;
  statusIndicator: CSSProperties;
  statusText: CSSProperties;
  controls: CSSProperties;
  filterGroup: CSSProperties;
  label: CSSProperties;
  select: CSSProperties;
  clearButton: CSSProperties;
  info: CSSProperties;
}

// Inline styles for simplicity (in production, use CSS modules or styled-components)
const styles: Styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    padding: '20px',
    backgroundColor: '#0f172a',
    minHeight: '100vh',
    color: '#e2e8f0',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    paddingBottom: '10px',
    borderBottom: '2px solid #334155',
  },
  title: {
    margin: 0,
    fontSize: '28px',
    color: '#f1f5f9',
  },
  statusBar: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  statusIndicator: {
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    animation: 'pulse 2s infinite',
  },
  statusText: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#94a3b8',
  },
  controls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
    padding: '15px',
    backgroundColor: '#1e293b',
    borderRadius: '8px',
  },
  filterGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#cbd5e1',
  },
  select: {
    padding: '8px 12px',
    fontSize: '14px',
    backgroundColor: '#334155',
    color: '#e2e8f0',
    border: '1px solid #475569',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  clearButton: {
    padding: '8px 16px',
    fontSize: '14px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  info: {
    fontSize: '14px',
    color: '#94a3b8',
  },
};

export default TradingDashboard;
