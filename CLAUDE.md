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
Use them as Tailwind utility classes:

```
bg-background-color-primary       text-text-color-primary
bg-background-color-secondary     text-text-color-secondary
bg-background-color-inverse       text-text-color-inverse
border-border-color-primary       text-text-color-disabled
```

Full token list: `packages/widelab-design-system/src/styles/theme-light-semantic.css`
