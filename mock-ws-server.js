/**
 * Mock WebSocket Server for Trading Dashboard
 * Simulates high-frequency trade data stream
 * Run with: node mock-ws-server.js
 */

const WebSocket = require('ws');

const PORT = 8080;
const wss = new WebSocket.Server({ port: PORT });

// Mock data configuration
const SYMBOLS = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN', 'META', 'NVDA', 'JPM'];
const BASE_PRICES = {
  AAPL: 175.50,
  GOOGL: 142.30,
  MSFT: 378.90,
  TSLA: 248.75,
  AMZN: 145.60,
  META: 325.40,
  NVDA: 495.20,
  JPM: 152.80
};

let tradeIdCounter = 0;

/**
 * Generate a realistic mock trade
 */
function generateTrade() {
  const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
  const basePrice = BASE_PRICES[symbol];

  // Price fluctuates +/- 2% from base
  const priceVariation = (Math.random() - 0.5) * 0.04 * basePrice;
  const price = (basePrice + priceVariation).toFixed(2);

  // Volume between 100 and 10,000 shares
  const volume = Math.floor(Math.random() * 9900) + 100;

  return {
    id: ++tradeIdCounter,
    symbol,
    price: parseFloat(price),
    volume,
    timestamp: new Date().toISOString(),
    side: Math.random() > 0.5 ? 'BUY' : 'SELL'
  };
}

wss.on('connection', (ws) => {
  console.log('✅ Client connected');

  // Send initial burst of trades (last 50 trades)
  console.log('📤 Sending initial trade history...');
  for (let i = 0; i < 50; i++) {
    ws.send(JSON.stringify(generateTrade()));
  }

  // Start streaming trades
  // Frequency: 5-10 trades per second (100-200ms interval)
  const minInterval = 500;
  const maxInterval = 800;

  let interval;

  const scheduleNextTrade = () => {
    const delay = Math.floor(Math.random() * (maxInterval - minInterval)) + minInterval;
    interval = setTimeout(() => {
      if (ws.readyState === WebSocket.OPEN) {
        const trade = generateTrade();
        ws.send(JSON.stringify(trade));
        scheduleNextTrade();
      }
    }, delay);
  };

  scheduleNextTrade();

  ws.on('close', () => {
    console.log('❌ Client disconnected');
    clearTimeout(interval);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    clearTimeout(interval);
  });
});

console.log(`🚀 Mock WebSocket server running on ws://localhost:${PORT}`);
console.log('📊 Simulating high-frequency trading data...');
console.log('💡 Connect your React app to ws://localhost:8080');
