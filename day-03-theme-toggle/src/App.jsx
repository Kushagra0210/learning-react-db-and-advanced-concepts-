import { useState } from 'react';
import './App.css';
export default function App() {
  const [isDark, setIsDark] = useState(false);
  function toggleTheme() {
    setIsDark(previous => !previous);
  }
  return (
    <main className={isDark ? "page dark" : "page light"}>
      <section className="card">
        <span className='theme-icon' aria-hidden="true">
          {isDark ? "🌙" : "☀️"}
        </span>
        < h1 >
          Theme toggle
        </h1 >
        <p> current threme : {isDark ? "DAARK" : "Light"}</p>
        <button type='button' onClick={toggleTheme}>
          {isDark ? "Switch to light mode " : " Switch to dark modee"}
        </button>
        {isDark && <p className='hint'> dark mode is enabled </p>}
      </section>

    </main >
  );
}
