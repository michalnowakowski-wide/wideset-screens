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

## Browser MCP (visual AI iteration)

The repo includes a **Playwright MCP server** that lets Claude Code see your running app in the browser — take screenshots, click around, and fix visual issues without you having to describe what's wrong.

### First-time setup

You only need to do this once.

**1. Install Playwright browsers**

Run this in your terminal:

```bash
npx playwright install chromium
```

This downloads the browser that Playwright controls (~150 MB). It takes a minute.

**2. Restart Claude Code**

Close and reopen Claude Code in this folder. The MCP server activates on startup.

That's it — no API keys, no config files to edit.

### Using it

Make sure your dev server is running (`pnpm dev`), then just ask Claude:

> *"Take a screenshot of localhost:5173 and fix anything that looks off"*

> *"The sidebar looks weird — can you check it and improve it?"*

> *"Click the Settings nav item and screenshot the result"*

Claude will open the browser, capture what it sees, and edit the code to fix it — then screenshot again to confirm.

### Troubleshooting

**"Browser not found" error** — run `npx playwright install chromium` and restart Claude Code.

**Nothing happens** — make sure `pnpm dev` is running and the app is reachable at `http://localhost:5173`.

**MCP server not connecting** — open `/mcp` in Claude Code to check server status, or restart Claude Code.

---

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
