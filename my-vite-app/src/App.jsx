import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

/**
 * App Component
 * Main application component with Tailwind CSS styling and counter functionality.
 * Features a hero section, documentation links, and social media connections.
 */
function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center py-16 px-4 sm:py-24">
        <div className="mb-8 flex gap-4 items-center">
          <img src={viteLogo} alt="Vite logo" className="w-16 h-16" />
          <span className="text-2xl font-semibold text-gray-700 dark:text-gray-300">+</span>
          <img src={reactLogo} alt="React logo" className="w-16 h-16" />
        </div>

        <h1 className="text-5xl sm:text-6xl font-bold text-center bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
          Vite + React + Tailwind
        </h1>

        <p className="text-lg text-gray-600 dark:text-gray-400 text-center max-w-2xl mb-8">
          Build fast, modern web applications with Vite, React, and Tailwind CSS.
        </p>

        <button
          type="button"
          onClick={() => setCount((count) => count + 1)}
          className="mb-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-purple-300 dark:focus:ring-purple-700"
          aria-label="Increment counter"
        >
          Count: <span className="font-bold">{count}</span>
        </button>

        <p className="text-sm text-gray-500 dark:text-gray-400">
          Click the button to increment the counter
        </p>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:py-24">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Why use Vite + React + Tailwind?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Lightning Fast
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Vite provides instant server start and fast HMR with its modern build tooling.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">⚛️</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                React Powered
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Build interactive UIs with React's component-based architecture and hooks.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Styled with Tailwind
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Utility-first CSS framework for rapid UI development with responsive design.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:py-24 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to get started?
          </h2>
          <p className="text-purple-100 mb-8 text-lg">
            Edit <code className="bg-purple-500/50 px-2 py-1 rounded">src/App.jsx</code> to customize this template.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://vite.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-purple-50 transition-colors focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
              Vite Docs
            </a>
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-purple-500/30 text-white font-semibold rounded-lg border border-white hover:bg-purple-500/50 transition-colors focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
              React Docs
            </a>
            <a
              href="https://tailwindcss.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-purple-500/30 text-white font-semibold rounded-lg border border-white hover:bg-purple-500/50 transition-colors focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
              Tailwind Docs
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-400 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p>Built with Vite ⚡ React ⚛️ and Tailwind CSS 🎨</p>
        </div>
      </footer>
    </div>
  )
}

export default App

