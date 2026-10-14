import { useState } from "react";
export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  function increase() {
    setCount(previousCount => previousCount + step);
  }
  function decrease() {
    setCount(previousCount => Math.max(0, previousCount - step));
  }
  function reset() {
    setCount(0);
  }
  return (
    <main>
      <h1>Counter App</h1>
      <h2>Count:{count}</h2>
      <p>Step size: {step}</p>
      <div>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>
      <div>
        <button onClick={() => setStep(1)}>Step 1</button>
        <button onClick={() => setStep(5)}>Step 5</button>
        <button onClick={() => setStep(10)}>Step 10</button>
      </div>
    </main>
  );
}
