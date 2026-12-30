import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

/**
 * App Component
 * Uses design system components and patterns from .github/design-system/
 */
function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'linear-gradient(to bottom right, #f0f9ff, #e0f2fe)' }}>
      {/* Hero Section */}
      <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <img src={viteLogo} alt="Vite logo" style={{ width: '64px', height: '64px' }} />
          <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>+</span>
          <img src={reactLogo} alt="React logo" style={{ width: '64px', height: '64px' }} />
        </div>

        <h1 style={{ fontSize: '3rem', fontWeight: 'bold', textAlign: 'center', margin: 0 }}>
          Vite + React + Tailwind
        </h1>

        <p style={{ fontSize: '1.125rem', textAlign: 'center', maxWidth: '32rem', color: '#666', margin: 0 }}>
          Built with design system patterns from .github/design-system/
        </p>

        {/* Button using design system */}
        <button
          type="button"
          onClick={() => setCount((count) => count + 1)}
          className="btn btn-primary btn-lg"
          style={{ marginTop: '1rem' }}
          aria-label="Increment counter"
        >
          Count: <span style={{ fontWeight: 'bold', marginLeft: '0.5rem' }}>{count}</span>
        </button>

        <p style={{ fontSize: '0.875rem', color: '#999', margin: 0 }}>
          Click to increment
        </p>
      </section>

      {/* Features Section with Design System Cards */}
      <section style={{ padding: '4rem 1rem', background: '#fff' }}>
        <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>
            Design System Features
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
            {/* Feature Card 1 */}
            <div className="card">
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>🎨</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Consistent Colors
              </h3>
              <p>
                Primary: #0079C2 | Accent: #FACC15 | Properly themed for light/dark modes
              </p>
            </div>

            {/* Feature Card 2 */}
            <div className="card">
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>📐</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Spacing & Radius
              </h3>
              <p>
                4px spacing scale | Consistent 4px border-radius across components
              </p>
            </div>

            {/* Feature Card 3 */}
            <div className="card">
              <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>🎯</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Component Patterns
              </h3>
              <p>
                Buttons, Cards, Inputs, Badges - All follow design system standards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Component Examples */}
      <section style={{ padding: '4rem 1rem', background: '#f9fafb' }}>
        <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '2rem' }}>
            Component Examples
          </h2>

          {/* Button Variants */}
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Button Variants
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <button className="btn btn-primary btn-sm">Small Primary</button>
              <button className="btn btn-primary btn-md">Medium Primary</button>
              <button className="btn btn-primary btn-lg">Large Primary</button>
              <button className="btn btn-secondary btn-md">Secondary</button>
              <button className="btn btn-ghost btn-md">Ghost</button>
            </div>
          </div>

          {/* Input Example */}
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Input Field
            </h3>
            <input
              type="text"
              placeholder="Type something..."
              className="input"
            />
          </div>

          {/* Badge Example */}
          <div style={{ marginBottom: '3rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              Badges
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge">Design System</span>
              <span className="badge">Tailwind CSS</span>
              <span className="badge">React</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '4rem 1rem', background: '#0079C2', color: 'white' }}>
        <div style={{ maxWidth: '56rem', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
            Design System Ready
          </h2>
          <p style={{ fontSize: '1.125rem', marginBottom: '2rem', opacity: 0.9 }}>
            Check `.github/design-system/` for detailed patterns and guidelines
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <a
              href="https://vite.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              Vite Docs
            </a>
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg"
            >
              React Docs
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App

