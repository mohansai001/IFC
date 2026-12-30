/**
 * App Component
 * 
 * @description Main application component demonstrating design system components
 * and patterns. Showcases buttons, cards, inputs, and badges from the design system.
 * 
 * Features:
 * - Interactive counter using custom hook
 * - Design system component showcase
 * - Responsive layout
 * - Accessibility-ready structure
 * 
 * @component
 * @returns {JSX.Element} Main application UI
 */
import { useState } from 'react';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { Input } from './components/Input';
import { Badge } from './components/Badge';
import { ErrorBoundary } from './components/ErrorBoundary';
import useCounter from './hooks/useCounter';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';

function App() {
  const { count, increment } = useCounter(0);
  const [inputValue, setInputValue] = useState('');

  return (
    <ErrorBoundary>
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          background: 'linear-gradient(to bottom right, #f0f9ff, #e0f2fe)',
        }}
      >
        {/* Hero Section */}
        <section
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem 1rem',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <img src={viteLogo} alt="Vite logo" style={{ width: '64px', height: '64px' }} />
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>+</span>
            <img src={reactLogo} alt="React logo" style={{ width: '64px', height: '64px' }} />
          </div>

          <h1
            style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              textAlign: 'center',
              margin: 0,
            }}
          >
            Vite + React + Tailwind
          </h1>

          <p
            style={{
              fontSize: '1.125rem',
              textAlign: 'center',
              maxWidth: '32rem',
              color: '#666',
              margin: 0,
            }}
          >
            Project structure follows .github instructions with proper component organization
          </p>

          {/* Counter Button */}
          <Button variant="primary" size="lg" onClick={increment} aria-label="Increment counter">
            Count: <span style={{ fontWeight: 'bold', marginLeft: '0.5rem' }}>{count}</span>
          </Button>

          <p style={{ fontSize: '0.875rem', color: '#999', margin: 0 }}>
            Click to increment
          </p>
        </section>

        {/* Features Section with Design System Cards */}
        <section style={{ padding: '4rem 1rem', background: '#fff' }}>
          <div style={{ maxWidth: '64rem', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.25rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '3rem' }}>
              Design System Components
            </h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {/* Feature Card 1 */}
              <Card>
                <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>🎨</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  Button Component
                </h3>
                <p>Variants: primary, secondary, ghost. Sizes: sm, md, lg</p>
              </Card>

              {/* Feature Card 2 */}
              <Card>
                <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>📐</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  Design System
                </h3>
                <p>4px spacing scale, consistent colors, typography system</p>
              </Card>

              {/* Feature Card 3 */}
              <Card>
                <div style={{ fontSize: '2.25rem', marginBottom: '1rem' }}>🎯</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                  Structure
                </h3>
                <p>Components, hooks, types, utils organized per .github guidelines</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Component Examples */}
        <section style={{ padding: '4rem 1rem', background: '#f9fafb' }}>
          <div style={{ maxWidth: '56rem', margin: '0 auto' }}>
            <h2
              style={{
                fontSize: '1.875rem',
                fontWeight: 'bold',
                marginBottom: '2rem',
              }}
            >
              Component Examples
            </h2>

            {/* Button Variants */}
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                Button Variants
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                <Button variant="primary" size="sm">
                  Small Primary
                </Button>
                <Button variant="primary" size="md">
                  Medium Primary
                </Button>
                <Button variant="primary" size="lg">
                  Large Primary
                </Button>
                <Button variant="secondary" size="md">
                  Secondary
                </Button>
                <Button variant="ghost" size="md">
                  Ghost
                </Button>
              </div>
            </div>

            {/* Input Example */}
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                Input Field
              </h3>
              <Input
                type="text"
                placeholder="Type something..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                aria-label="Sample input field"
              />
            </div>

            {/* Badge Example */}
            <div style={{ marginBottom: '3rem' }}>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                Badges
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                <Badge>Design System</Badge>
                <Badge>React 19</Badge>
                <Badge>Vite</Badge>
                <Badge>TypeScript Ready</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section
          style={{
            padding: '4rem 1rem',
            background: '#0079C2',
            color: 'white',
          }}
        >
          <div style={{ maxWidth: '56rem', margin: '0 auto', textAlign: 'center' }}>
            <h2
              style={{
                fontSize: '2.25rem',
                fontWeight: 'bold',
                marginBottom: '1.5rem',
              }}
            >
              Project Structure Aligned
            </h2>
            <p
              style={{
                fontSize: '1.125rem',
                marginBottom: '2rem',
                opacity: 0.9,
              }}
            >
              Following .github instructions with proper component, hooks, and type organization
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '1rem',
                justifyContent: 'center',
              }}
            >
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
    </ErrorBoundary>
  );
}

export default App;
