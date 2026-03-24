# Widelab Starter

A prototype workspace for building apps with the Widelab Design System using AI tools.

## Get started

**Prerequisites:** [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io/installation)

1. Clone the repository - https://github.com/widelab-development/wideset-test-template.git
2. Navigate to the repository - cd wideset-test-template
3. Install dependencies - pnpm install
4. Start the development server - pnpm dev
5. Open the application - http://localhost:5173


Open [http://localhost:5173](http://localhost:5173) — you're live.

Edit `apps/starter/src/App.tsx` and the browser updates instantly.

## Prototyping with AI

Open this repo in [Cursor](https://www.cursor.com) or use [Claude Code](https://claude.ai/code) and describe what you want to build. The AI has full access to the design system source and will use the correct components automatically.

**Example prompts:**
- *"Create a login form with email and password fields, a submit button, and an error alert"*
- *"Build a settings page with a sidebar nav and tabs for profile, notifications, and security"*
- *"Add a data table with pagination and a filter bar at the top"*

The AI will look up component APIs directly from the source in `packages/widelab-design-system/src/components/` — so it always uses correct prop names and variant values.

## Available components

See [`docs/components.md`](./docs/components.md) for the full component reference with props and usage examples.

## Project structure

```
apps/
  starter/
    src/
      App.tsx        ← start here
      main.tsx       ← imports DS styles
packages/
  widelab-design-system/
    src/
      components/    ← component source + types
      styles/        ← design tokens
      icons/         ← icon library
      index.ts       ← all exports
```

## Importing components

```tsx
import { Button, TextInput, Modal } from '@widelab-development/design-system'
```

All available exports are listed in `packages/widelab-design-system/src/index.ts`.
