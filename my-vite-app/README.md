# React Vite + Tailwind CSS Project

A modern, fast, and stylish web application template built with **Vite**, **React**, and **Tailwind CSS**.

## Features

- ⚡ **Vite** - Next generation frontend tooling with instant server start and fast HMR
- ⚛️ **React 18** - A JavaScript library for building user interfaces with components
- 🎨 **Tailwind CSS** - A utility-first CSS framework for rapid UI development
- 📦 **PostCSS & Autoprefixer** - Automated CSS transformations and vendor prefixing
- 🌙 **Dark Mode Support** - Built-in dark mode with Tailwind
- ♿ **Accessibility Ready** - Components built with WCAG 2.2 Level AA standards
- 🤖 **Copilot-Ready** - Includes GitHub Copilot instructions and prompts in `.github/`

## Quick Start

### Prerequisites

- Node.js 16.x or higher
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd my-vite-app
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run linting

## Project Structure

```
src/
├── App.jsx           # Main application component
├── App.css           # Component-specific styles
├── index.css         # Global styles with Tailwind directives
├── main.jsx          # Application entry point
└── assets/           # Static assets

.github/
├── copilot-instructions.md     # Main Copilot configuration
├── instructions/
│   ├── a11y.instructions.md    # Accessibility guidelines
│   ├── code-review.instructions.md  # Code review standards
│   ├── reactjs.instructions.md      # React best practices
│   └── prompt.instructions.md       # Prompt guidelines
├── agents/
│   ├── code-reviewer.agent.md       # Code review agent config
│   ├── debug.agent.md               # Debug agent config
│   └── planner.agent.md             # Planner agent config
├── design-system/
│   ├── base.md                      # Design system base
│   └── common-components.md         # Reusable components
└── prompts/
    ├── 01-react-tw-vite-setup.prompt.md
    ├── 02-reusable-component.prompt.md
    ├── 03-figma-to-code.prompt.md
    ├── ... (and more prompt templates)
```

## Tailwind CSS Configuration

The project includes a fully configured Tailwind setup with:
- Content paths configured for all React files
- Dark mode support enabled
- Custom theme extensions available in `tailwind.config.js`
- Full utility classes

## Customization

Edit `tailwind.config.js` to customize colors, fonts, spacing, and more:

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // Add customizations here
    },
  },
  plugins: [],
}
```

## GitHub Copilot Integration

This project is configured to work with GitHub Copilot in VS Code. The `.github/` folder contains:

- **Instructions** - Guidelines for accessibility, code review, React development, and prompts
- **Agents** - Custom agent configurations for specialized tasks
- **Prompts** - Pre-built prompt templates for common development tasks
- **Design System** - Reusable component patterns and design guidelines

Copilot will automatically follow these guidelines when helping you develop.

## Learn More

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
