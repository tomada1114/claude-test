# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Overview

This is a React + TypeScript project for "AI Assist Pro" - a Japanese language landing page built with Vite, Tailwind CSS, and Framer Motion. The application is a single-page application showcasing an AI assistance service.

## Development Commands

```bash
# Development server
npm run dev

# Build the project (TypeScript compilation + Vite build)
npm run build

# Preview production build
npm run preview
```

## Architecture

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS with custom animations
- **UI**: Framer Motion for animations, Lucide React for icons
- **Structure**: Component-based architecture in `src/components/`

### Key Components
- `App.tsx`: Main application layout with all page sections
- `components/`: Individual sections (Hero, Features, Pricing, etc.)
- `hooks/useScrollPosition.ts`: Custom hook for scroll-based effects
- `index.css`: Global styles and Tailwind utilities

### Styling System
- Tailwind CSS with custom animations (fade-up, fade-in, slide-in, float)
- Glass morphism effect classes
- Gradient text utilities
- Custom button styles (btn-primary)

## Notes

- All UI text is in Japanese
- Uses TypeScript strict mode with additional linting rules
- No test framework currently configured
- Components use React functional components with hooks