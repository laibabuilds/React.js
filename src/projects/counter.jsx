import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Counter: {count}</h1>
      <p>{count % 2 === 0 ? "Even number hai" : "Odd number hai"}</p>

      <button onClick={() => setCount(count + 1)}>+ Plus</button>
      <button onClick={() => setCount(count - 1)}>- Minus</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}

export default App
