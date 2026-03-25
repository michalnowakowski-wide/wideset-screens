# Widelab Workspace

## Repo structure

```
apps/starter/          — Vite + React + TS app (edit files here)
packages/widelab-design-system/src/
  components/          — all UI components
  styles/              — design tokens, Tailwind theme, CSS utilities
  icons/               — icon components
  index.ts             — full export list
```

## App entry points

- `apps/starter/src/App.tsx` — main view, start here
- `apps/starter/src/main.tsx` — mounts app, imports DS styles

## How to use DS components

All imports come from the package name, never from a relative path:

```tsx
import { Button, Badge, TextInput } from '@widelab-development/design-system'
```

Full export list: `packages/widelab-design-system/src/index.ts`

## How to look up a component's API

Before writing code with a component, read its source:

```
packages/widelab-design-system/src/components/{component-name}/{Component}.variants.ts  — valid variant values
packages/widelab-design-system/src/components/{component-name}/{Component}.types.ts     — all props
packages/widelab-design-system/src/components/{component-name}/{Component}.tsx          — sub-components and usage
```

Example: for `Button` → read `packages/widelab-design-system/src/components/button/Button.variants.ts`

**Never guess variant values. Always check the variants file first.**

## Common component APIs (quick reference)

### Button
```tsx
<Button variant="primary|secondary|danger|success|inverse" preset="filled|border|ghost" size="xs|sm|md|lg">
  Label
</Button>
```

### Badge
```tsx
<Badge color="neutral|info|positive|notice|negative" size="sm|md|lg" shape="square|round" emphasis="low|high">
  Label
</Badge>
```

### TextInput
```tsx
<TextInput preset="border|ghost" variant="primary|danger" size="sm|md|lg" placeholder="..." value={val} onChange={...} />
```

### Select
```tsx
<Select options={[{ label: 'Option', value: 'opt' }]} placeholder="Pick one" preset="border|ghost" variant="primary|danger" size="sm|md|lg" onValueChange={...} />
```

### Checkbox
```tsx
<Checkbox size="sm|lg" variant="primary|danger" label="Label" description="Helper text" checked={...} onCheckedChange={...} />
```

### Switch
```tsx
<Switch size="sm|lg" label="Label" labelPosition="left|right" checked={...} onCheckedChange={...} />
```

### Tabs
```tsx
<Tabs defaultValue="tab1" type="regular|fullWidth|pill" size="sm|lg">
  <TabsList>
    <TabsItem value="tab1"><TabsLabel>Tab 1</TabsLabel></TabsItem>
  </TabsList>
  <TabsContent value="tab1">Content</TabsContent>
</Tabs>
```

### Modal
```tsx
<Modal.Root>
  <Modal.Trigger asChild><Button variant="primary">Open</Button></Modal.Trigger>
  <Modal.Container size="md|lg">
    <Modal.Header><Modal.Title>Title</Modal.Title></Modal.Header>
    <Modal.Content>Body</Modal.Content>
    <Modal.Footer>...</Modal.Footer>
  </Modal.Container>
</Modal.Root>
```

### InlineAlert
```tsx
<InlineAlert variant="info|success|warning|error" orientation="horizontal|vertical">
  <InlineAlert.Title>Title</InlineAlert.Title>
  <InlineAlert.Message>Message</InlineAlert.Message>
</InlineAlert>
```

### Tooltip
```tsx
<Tooltip variant="default|inverse">
  <Tooltip.Trigger asChild><Button variant="secondary">Hover me</Button></Tooltip.Trigger>
  <Tooltip.Content><Tooltip.Label>Tooltip text</Tooltip.Label></Tooltip.Content>
</Tooltip>
```

## Design tokens (Tailwind classes)

Token CSS variables are defined in `packages/widelab-design-system/src/styles/`.
!Important: Only use the variables from that directory.


### Background

```
bg-static-background          — page / card background (white)
bg-static-highlight-subtle    — sidebar, secondary surface (light gray)
bg-static-highlight-base      — hover state, active nav item
bg-static-overlay             — modal backdrop
bg-static-inverse-background  — dark/inverse surface
```

### Text

```
text-static-base              — primary body text
text-static-subtle            — secondary / muted text
text-static-strong            — headings, emphasized text
text-static-inverse-strong    — text on dark backgrounds
```

### Border

```
border-static-base            — default borders
border-static-subtle          — dividers, hairlines
border-static-strong          — prominent borders
```

### Dynamic (component accent colors — maps to Button/Badge variants)

```
bg-background-color-dynamic-primary-default
bg-background-color-dynamic-danger-default
bg-background-color-dynamic-inverse-default
```

Full token list (as `@theme` vars): `packages/widelab-design-system/src/styles/theme-light-semantic.css`
Discover all available classes in use: grep `bg-static` / `text-static` in `packages/widelab-design-system/src/components/`.

## Icons

Icons use SVG with `width="1em" height="1em"` — they scale with `font-size`.

**Always control size via font-size on a wrapper span, not className w-N h-N:**

```tsx
import { IconDashboardLine } from '@widelab-development/design-system'

// Correct — fontSize controls the icon size
<span style={{ fontSize: 16, display: 'flex', alignItems: 'center' }}>
  <IconDashboardLine />
</span>

// Also correct — pass style directly if the icon accepts it
<IconDashboardLine style={{ fontSize: 20 }} />
```

Passing `className="w-4 h-4"` to an icon has no effect — use the span wrapper pattern above.

## Tailwind setup in the starter app

The starter app (`apps/starter`) has `@tailwindcss/vite` configured and imports `@import 'tailwindcss/utilities'` — basic utilities work. Known caveat: **responsive prefix variants (`lg:`, `md:`, etc.) may not generate reliably** in the current setup. For layout columns and grid, prefer inline `style` props instead of `lg:grid-cols-N`:

```tsx
// Prefer this for reliable multi-column grids:
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 16 }}>

// Avoid this (responsive prefix may not compile):
<div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
```

## Browser MCP — visual iteration workflow

The repo has a Playwright MCP server configured (`.mcp.json`). When it is available in your session, use it proactively for any visual/UI work.

**Standard workflow:**

1. Take a screenshot before making changes — `mcp__playwright__browser_navigate` to `http://localhost:5173`, then `mcp__playwright__browser_take_screenshot`
2. Identify visual issues from the screenshot (don't rely on description alone)
3. Make code changes
4. Take a second screenshot to verify the fix

**When to use the browser MCP without being asked:**
- Any time you write or change layout, components, or styling
- When a user says something "looks wrong" or "ugly" — screenshot first, diagnose from what you see
- After finishing a UI task, take a final screenshot to confirm the result looks correct

**Useful tools available:**
- `mcp__playwright__browser_navigate` — go to a URL
- `mcp__playwright__browser_take_screenshot` — capture the viewport or full page
- `mcp__playwright__browser_snapshot` — get the accessibility tree (for finding elements to click)
- `mcp__playwright__browser_click` — click an element by ref
- `mcp__playwright__browser_evaluate` — run JS in the page (e.g. read computed CSS vars)
