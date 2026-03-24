# Widelab Workspace

## Structure

- `apps/starter` — Vite + React + TypeScript app template
- `packages/widelab-design-system` — Widelab Design System source (copy from widelab-design-system repo)

## Design System

All UI components, tokens, and styles come from `@widelab-development/design-system`.
Source lives in `packages/widelab-design-system/src/`.

When building views in `apps/starter`, always reference components from the DS:
- Components: `packages/widelab-design-system/src/components/`
- Styles/tokens: `packages/widelab-design-system/src/styles/`
- Icons: `packages/widelab-design-system/src/icons/`
- Types: `packages/widelab-design-system/src/types/`

Import in app code as: `import { Button } from '@widelab-development/design-system'`

## Adding DS to the workspace

1. Copy contents of the widelab-design-system repo into `packages/widelab-design-system/`
2. In `apps/starter/package.json`, move `@widelab-development/design-system` from `/_dependencies` to `dependencies`
3. Run `pnpm install` from workspace root
