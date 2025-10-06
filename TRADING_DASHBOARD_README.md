# Real-Time Trading Dashboard - React Learning Project

## 🎯 Purpose

This project helps you transition from **Angular to React** while preparing for the QRT Web Developer role. It demonstrates:

- Real-time data handling with WebSockets
- High-performance data visualization
- React hooks (useState, useEffect, useMemo)
- Component composition
- Performance optimization patterns

## 🏗️ Architecture

### Components Structure

```
src/
├── components/
│   ├── TradingDashboard.js    # Main container with WebSocket connection
│   ├── TradeTable.js          # Displays trade list
│   └── Statistics.js          # Live aggregated metrics
└── App.js                     # Root component
```

### Mock Server

- `mock-ws-server.js` - WebSocket server simulating high-frequency trade data
- Generates 5-10 trades/second
- 8 symbols (AAPL, GOOGL, MSFT, TSLA, AMZN, META, NVDA, JPM)

## 🚀 Getting Started

### 1. Start the Mock WebSocket Server

```bash
node mock-ws-server.js
```

You should see:
```
🚀 Mock WebSocket server running on ws://localhost:8080
📊 Simulating high-frequency trading data...
```

### 2. Start the React App

In a **separate terminal**:

```bash
npm start
```

The app will open at `http://localhost:3000`

## 📚 Key React Concepts for Angular Developers

### 1. **useState** (vs Angular Signals/Properties)

```javascript
// React
const [trades, setTrades] = useState([]);

// Angular equivalent
trades = signal([]);
// or
trades: Trade[] = [];
```

### 2. **useEffect** (vs Lifecycle Hooks)

```javascript
// React - runs on mount/unmount
useEffect(() => {
  // ngOnInit logic
  const ws = new WebSocket('ws://localhost:8080');

  return () => {
    // ngOnDestroy logic
    ws.close();
  };
}, []); // Empty deps = run once
```

```typescript
// Angular equivalent
ngOnInit() {
  this.ws = new WebSocket('ws://localhost:8080');
}

ngOnDestroy() {
  this.ws.close();
}
```

### 3. **useMemo** (vs Pipes/Computed)

```javascript
// React
const filteredTrades = useMemo(() => {
  return trades.filter(t => t.symbol === 'AAPL');
}, [trades]);
```

```typescript
// Angular equivalent
filteredTrades = computed(() => {
  return this.trades().filter(t => t.symbol === 'AAPL');
});
// or use a pipe in template
```

### 4. **Props** (vs @Input)

```javascript
// React
function TradeTable({ trades }) { ... }

// Usage
<TradeTable trades={filteredTrades} />
```

```typescript
// Angular
@Input() trades: Trade[];
```

## 🎓 Learning Path

### Week 1: Basic React
- [x] Component structure
- [x] Props and state
- [x] Event handling
- [x] Basic hooks (useState, useEffect)

### Week 2: Real-Time Data (Current Project)
- [x] WebSocket connection management
- [x] Live data updates
- [x] Performance optimization (useMemo)
- [x] Filter/search functionality
- [ ] **Next**: Add throttling for high-frequency updates
- [ ] **Next**: Add react-window for virtualization

### Week 3: Advanced Patterns
- [ ] TypeScript migration
- [ ] D3.js integration for charts
- [ ] Advanced state management (Context or Zustand)
- [ ] Error boundaries

## 🔧 Next Steps & Enhancements

### Performance Optimizations (QRT Requirements!)

1. **Add Throttling/Batching**
   ```javascript
   // Batch updates every 100ms instead of every message
   useEffect(() => {
     let buffer = [];
     const flushInterval = setInterval(() => {
       if (buffer.length > 0) {
         setTrades(prev => [...buffer, ...prev].slice(0, 1000));
         buffer = [];
       }
     }, 100);

     ws.onmessage = (event) => {
       buffer.push(JSON.parse(event.data));
     };

     return () => clearInterval(flushInterval);
   }, []);
   ```

2. **Add react-window for Virtualization**
   ```bash
   npm install react-window
   ```

   This renders only visible rows (critical for 1000+ trades)

3. **Add useCallback for Functions**
   ```javascript
   const handleFilter = useCallback((symbol) => {
     setFilterSymbol(symbol);
   }, []);
   ```

### Feature Additions

- **Charts**: Add D3.js price history chart
- **Alerts**: Price threshold notifications
- **Sorting**: Sort by price, volume, time
- **Search**: Full-text search across trades
- **Export**: Download trades as CSV
- **Dark/Light Mode**: Theme toggle

### TypeScript Migration

Convert to `.tsx` files:
```typescript
interface Trade {
  id: number;
  symbol: string;
  price: number;
  volume: number;
  timestamp: string;
  side: 'BUY' | 'SELL';
}

interface TradeTableProps {
  trades: Trade[];
}

const TradeTable: React.FC<TradeTableProps> = ({ trades }) => {
  // ...
}
```

## 🎯 QRT Role Alignment

This project demonstrates the **exact skills** mentioned in the job ad:

| Requirement | Implementation |
|-------------|----------------|
| React proficiency | ✅ Hooks, components, state management |
| TypeScript | 🔜 Ready to migrate |
| WebSockets | ✅ Real-time connection management |
| Real-time visualization | ✅ Live trade table + stats |
| High data volumes | ✅ 1000 trade buffer, virtualization ready |
| Performance tuning | ✅ useMemo, batching patterns |
| Iterative development | ✅ Modular, extensible architecture |

## 📖 Additional Resources

### React Docs
- [React Hooks](https://react.dev/reference/react)
- [useEffect Guide](https://react.dev/learn/synchronizing-with-effects)
- [Performance Optimization](https://react.dev/learn/render-and-commit)

### Libraries to Explore
- [react-window](https://github.com/bvaughn/react-window) - Virtualization
- [D3.js](https://d3js.org/) - Data visualization
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Recharts](https://recharts.org/) - React charts

### WebSocket Patterns
- [MDN WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [Reconnection strategies](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket/readyState)

## 🐛 Troubleshooting

### WebSocket Connection Failed
- Ensure `mock-ws-server.js` is running
- Check console for port 8080 conflicts
- Verify WebSocket URL: `ws://localhost:8080`

### Performance Issues
- Browser may slow with 1000+ trades
- Implement batching (see enhancements above)
- Use React DevTools Profiler to identify bottlenecks

### React Warnings
- "React is declared but never read" - Safe to ignore or remove `import React`
- Use React DevTools browser extension for debugging

## 💡 Tips from an Angular Developer Perspective

1. **No Services**: React components manage their own data. For shared state, use Context or state management libraries.

2. **No Dependency Injection**: Pass functions and data as props or use Context.

3. **Immutability**: Always create new arrays/objects when updating state:
   ```javascript
   // Good
   setTrades([newTrade, ...trades]);

   // Bad
   trades.push(newTrade);
   setTrades(trades); // Won't trigger re-render!
   ```

4. **Effect Dependencies**: Similar to Angular's change detection, but manual:
   ```javascript
   useEffect(() => {
     // Runs when `filterSymbol` changes
   }, [filterSymbol]);
   ```

5. **No Template Syntax**: JSX is JavaScript. Use `.map()`, ternaries, `&&` for logic.

Good luck with your QRT interview preparation! 🚀
