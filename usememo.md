 ok.. so useMemo is a hook that you can wrap around a function that could be potentiall expensive. since in react, 
functions declared in the compnent are recalculated every render (how long is the time between renders?). useMemo will 
recalculate only when the depedencies change. please check my understanding. 

⏺ Almost perfect! Just one clarification:

  Your understanding ✅:

  - useMemo prevents expensive recalculations
  - Without it, the computation runs on every render
  - With it, only recalculates when dependencies change

  Small correction:

  useMemo doesn't wrap a function that's expensive - it wraps the result of an expensive computation:

  // ❌ Not wrapping a function
  const result = useMemo(expensiveFunction, [deps]);

  // ✅ Wrapping the computation/result
  const result = useMemo(() => expensiveFunction(), [deps]);

  Think of it as "memoize this value":
  - useCallback = "remember this function"
  - useMemo = "remember this computed value"

  Render timing:

  "How long between renders" varies:
  - State changes → immediate re-render
  - Props change → immediate re-render
  - Parent re-renders → child re-renders
  - Could be milliseconds or never, depending on user interaction

  Every render re-runs the entire component function from top to bottom, so any variables/calculations are recreated
  unless memoized.

  Your understanding is spot on! You've grasped the React mental model really well coming from Angular.