import { useState } from 'react';

export default function Counter() {
    const [count, setCount] = useState(0);

  return (
    <div style={{ border: '2px solid white', padding: '20px', margin: '10px' }}>
      <h2>CounterApp</h2>
      <h4>Count: {count}</h4>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ margin: '0 10px' }}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
