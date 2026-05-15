import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header>
        <h1>Azure Static Web App</h1>
        <p className="subtitle">High-Performance Global Delivery Prototype</p>
      </header>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          Interactions: {count}
        </button>
        <p style={{ marginTop: '1.5rem', color: 'var(--text-muted)' }}>
          Click the button above to test interactive state management.
        </p>

        <div className="metrics">
          <div className="metric-box">
            <div className="metric-value">99.9%</div>
            <div className="metric-label">Uptime</div>
          </div>
          <div className="metric-box">
            <div className="metric-value">&lt;50ms</div>
            <div className="metric-label">Latency</div>
          </div>
          <div className="metric-box">
            <div className="metric-value">Global</div>
            <div className="metric-label">Distribution</div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
