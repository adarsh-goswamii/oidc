---
name: React TypeScript Vite Setup
overview: Set up a modern React frontend project using TypeScript, Vite as the build tool, Tailwind CSS for styling, Radix UI for accessible components, react-hook-form with Zod for form handling and validation. Includes essential libraries like React Router and TanStack Query. Uses Bun as the package manager.
todos:
  - id: init-vite
    content: Initialize Vite project with React TypeScript template
    status: completed
  - id: install-deps
    content: Install all dependencies (React, TypeScript, Tailwind, Radix UI, react-hook-form, Zod, React Router, TanStack Query, ESLint)
    status: completed
    dependencies:
      - init-vite
  - id: setup-form-validation
    content: Configure react-hook-form with Zod resolver and create form utilities
    status: completed
    dependencies:
      - install-deps
  - id: setup-radix-ui
    content: Set up Radix UI components with Tailwind integration
    status: completed
    dependencies:
      - install-deps
      - configure-tailwind
  - id: configure-tailwind
    content: Configure Tailwind CSS (config files and CSS directives)
    status: completed
    dependencies:
      - install-deps
  - id: setup-structure
    content: Create project folder structure (components, etc.)
    status: completed
    dependencies:
      - install-deps
  - id: config-files
    content: Set up configuration files (vite.config.ts, tsconfig.json, etc.)
    status: completed
    dependencies:
      - install-deps
  - id: initial-components
    content: Create initial App.tsx and update index.css with Tailwind
    status: completed
    dependencies:
      - configure-tailwind
  - id: gitignore
    content: Create .gitignore file for Node/React projects
    status: completed
---

# React TypeScript Vite Setup Plan

## Overview

Create a modern React frontend project with TypeScript, Vite build tool, and Tailwind CSS. This setup uses Bun as the package manager for fast installation and execution. This setup provides fast development experience, type safety, and modern styling capabilities.

## Technology Stack

### Core

- **React 18+** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework

### UI Components & Forms

- **Radix UI** - Accessible, unstyled UI component primitives
- **react-hook-form** - Performant form library with minimal re-renders
- **Zod** - TypeScript-first schema validation
- **@hookform/resolvers** - Resolver to integrate Zod with react-hook-form

### Essential Libraries (Recommended)

- **React Router** - Declarative routing for React applications
- **TanStack Query (React Query)** - Powerful data fetching, caching, and synchronization
- **clsx** or **class-variance-authority** - Utility for conditional className handling with Tailwind

### Development Tools

- **Bun** - Fast JavaScript runtime and package manager
- **ESLint** - Code linting

## Implementation Steps

### 1. Initialize Vite Project

- Run `bunx create vite@latest . -- --template react-ts` to initialize the project in the current directory (or `bun create vite . --template react-ts`)
- This creates the basic Vite + React + TypeScript structure

### 2. Install Dependencies

Using Bun package manager commands:

- Install core dependencies: `bun add react react-dom`
- Install dev dependencies: `bun add -d typescript @types/react @types/react-dom @vitejs/plugin-react vite`
- Install Tailwind CSS: `bun add -d tailwindcss postcss autoprefixer`
- Install Radix UI: `bun add @radix-ui/react-*` (install specific primitives as needed, e.g., `bun add @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-select @radix-ui/react-label`, etc.)
- Install form libraries: `bun add react-hook-form zod @hookform/resolvers`
- Install routing: `bun add react-router-dom`
- Install data fetching: `bun add @tanstack/react-query`
- Install utility: `bun add clsx` or `bun add class-variance-authority` (for conditional Tailwind classes)
- Install ESLint: `bun add -d eslint eslint-plugin-react eslint-plugin-react-hooks @typescript-eslint/eslint-plugin @typescript-eslint/parser`

### 3. Configure Tailwind CSS

- Create `tailwind.config.js` with content paths for React components
- Create `postcss.config.js` for PostCSS configuration
- Add Tailwind directives to main CSS file (typically `src/index.css`)

### 4. Project Structure

Create the following structure:

```
oidc/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ui/          # Radix UI + Tailwind components
│   │   └── forms/       # Form components using react-hook-form
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Utility functions, form schemas (Zod)
│   ├── routes/          # Route components (if using React Router)
│   ├── App.tsx          # Main App component
│   ├── main.tsx         # Entry point
│   ├── index.css        # Global styles with Tailwind
│   └── vite-env.d.ts    # Vite type definitions
├── index.html           # HTML template
├── tsconfig.json        # TypeScript configuration
├── tsconfig.node.json   # TypeScript config for Node
├── vite.config.ts       # Vite configuration
├── package.json         # Dependencies and scripts
└── .gitignore           # Git ignore rules
```

### 5. Configure Form Validation Setup

- Set up Zod schema validation with react-hook-form
- Configure `@hookform/resolvers/zod` resolver
- Create example form schema in `src/lib/schemas/` directory
- Set up form utilities/helpers if needed

### 6. Configure Radix UI with Tailwind

- Install commonly used Radix UI primitives
- Create styled wrapper components in `src/components/ui/` that combine Radix primitives with Tailwind classes
- Set up base component patterns (Button, Dialog, Select, etc.)

### 7. Configuration Files

- **vite.config.ts**: Configure Vite with React plugin
- **tsconfig.json**: TypeScript compiler options for React
- **tailwind.config.js**: Tailwind configuration with content paths
- **postcss.config.js**: PostCSS configuration for Tailwind
- **.gitignore**: Standard Node/React gitignore rules

### 8. Initial Setup Files

- Update `src/App.tsx` with a basic component demonstrating Tailwind CSS
- Update `src/index.css` with Tailwind directives
- Create a simple `index.html` if needed

### 9. Package.json Scripts

Add standard scripts:

- `dev`: Start development server
- `build`: Build for production
- `preview`: Preview production build
- `lint`: Run ESLint

### 10. Setup React Router (if routing needed)

- Configure React Router in `src/main.tsx` or `src/App.tsx`
- Create route structure
- Set up navigation components

### 11. Setup TanStack Query

- Configure QueryClient and QueryClientProvider in `src/main.tsx`
- Set up query defaults and error handling
- Create example query hooks pattern

### 12. Optional Enhancements

- ESLint configuration for React + TypeScript
- Environment variable support (.env files)
- Create base UI component library using Radix + Tailwind
- Set up path aliases in `tsconfig.json` (e.g., `@/components`, `@/lib`)

## Files to Create/Modify

### Core Configuration Files

- `package.json` - Dependencies and scripts
- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tsconfig.node.json` - TypeScript config for build tools
- `tailwind.config.js` - Tailwind CSS configuration
- `postcss.config.js` - PostCSS configuration
- `.gitignore` - Git ignore rules
- `.eslintrc.cjs` - ESLint configuration (optional but recommended)

### Source Files

- `index.html` - HTML entry point
- `src/main.tsx` - React entry point
- `src/App.tsx` - Main App component
- `src/index.css` - Global styles with Tailwind directives
- `src/vite-env.d.ts` - Vite type definitions

## Benefits of This Setup

- **Fast Package Management**: Bun provides extremely fast package installation and execution
- **Fast Development**: Vite provides instant HMR (Hot Module Replacement)
- **Type Safety**: TypeScript + Zod provides end-to-end type safety
- **Modern Styling**: Tailwind CSS for rapid UI development
- **Accessible Components**: Radix UI provides accessible, unstyled primitives
- **Efficient Forms**: react-hook-form with Zod validation minimizes re-renders
- **Data Management**: TanStack Query handles server state elegantly
- **Production Ready**: Optimized builds with Vite
- **Developer Experience**: Excellent tooling and fast refresh

## Recommended Radix UI Primitives to Install

Common primitives you'll likely need:

- `@radix-ui/react-dialog` - Modals
- `@radix-ui/react-dropdown-menu` - Dropdown menus
- `@radix-ui/react-select` - Select inputs
- `@radix-ui/react-label` - Accessible labels
- `@radix-ui/react-slot` - Composable components
- `@radix-ui/react-separator` - Dividers
- `@radix-ui/react-tabs` - Tabs
- `@radix-ui/react-toast` - Toast notifications
- `@radix-ui/react-tooltip` - Tooltips

Install only what you need to keep bundle size minimal.