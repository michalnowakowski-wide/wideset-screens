# Widelab DS — Component Reference

All components are imported from `@widelab-development/design-system`.

Source for every component:
`packages/widelab-design-system/src/components/{component-name}/`

When in doubt about a prop, read the source:
- `{Component}.variants.ts` — exact valid values for every variant
- `{Component}.types.ts` — all props and types
- `{Component}.tsx` — sub-components attached to the main export

> **For LLMs:** Before writing any component usage, read its `.variants.ts` file. Never guess variant values. See `CLAUDE.md` for design token class names, icon sizing, Tailwind caveats, and the browser MCP workflow.

---

## Design token classes (quick reference)

Use these Tailwind utility classes for custom layout and wrapping elements. **Do not use `bg-background-color-primary` or similar — those do not exist.**

| Token | Class |
|-------|-------|
| Page/card background | `bg-static-background` |
| Sidebar / secondary surface | `bg-static-highlight-subtle` |
| Hover / active state bg | `bg-static-highlight-base` |
| Primary text | `text-static-base` |
| Secondary / muted text | `text-static-subtle` |
| Heading / strong text | `text-static-strong` |
| Default border | `border-static-base` |
| Divider / hairline | `border-static-subtle` |

---

## Icons

```tsx
import { IconDashboardLine, IconSearch } from '@widelab-development/design-system'

// Icons are 1em × 1em SVGs — control size via font-size on a wrapper
<span style={{ fontSize: 16, display: 'flex', alignItems: 'center' }}>
  <IconDashboardLine />
</span>
```

Available icons: see `packages/widelab-design-system/src/icons/index.ts`

---

## Button

Source: `packages/widelab-design-system/src/components/button/`

```tsx
import { Button, IconButton, LinkButton } from '@widelab-development/design-system'

<Button variant="primary" preset="filled" size="md">Label</Button>
```

| Prop | Values |
|------|--------|
| `variant` | `primary` `secondary` `danger` `success` `inverse` |
| `preset` | `filled` `border` `ghost` |
| `size` | `xs` `sm` `md` `lg` |

Sub-components: `Button.Icon`, `Button.TruncatedText`

```tsx
// Icon-only button
<IconButton variant="primary" icon={IconSearch} />

// Link button
<LinkButton variant="primary" href="/path">Go</LinkButton>
```

---

## Badge

Source: `packages/widelab-design-system/src/components/badge/`

```tsx
import { Badge } from '@widelab-development/design-system'

<Badge color="neutral">Label</Badge>
```

| Prop | Values |
|------|--------|
| `color` | `neutral` `info` `positive` `notice` `negative` |
| `size` | `sm` `md` `lg` |
| `shape` | `square` `round` |
| `emphasis` | `low` `high` |

Sub-components: `Badge.Icon`

---

## TextInput

Source: `packages/widelab-design-system/src/components/text-input/`

```tsx
import { TextInput } from '@widelab-development/design-system'

<TextInput preset="border" variant="primary" size="md" placeholder="Enter value" value={val} onChange={e => setVal(e.target.value)} />
```

| Prop | Values |
|------|--------|
| `preset` | `border` `ghost` |
| `variant` | `primary` `danger` |
| `size` | `sm` `md` `lg` |
| `clearable` | `boolean` |

Sub-components: `TextInput.Prefix`, `TextInput.Suffix`, `TextInput.Icon`, `TextInput.IconButton`, `TextInput.Button`, `TextInput.Input`

---

## Select

Source: `packages/widelab-design-system/src/components/select/`

```tsx
import { Select } from '@widelab-development/design-system'

<Select
  options={[{ label: 'Option A', value: 'a' }, { label: 'Option B', value: 'b' }]}
  placeholder="Choose one"
  onValueChange={val => console.log(val)}
/>
```

| Prop | Values |
|------|--------|
| `preset` | `border` `ghost` |
| `variant` | `primary` `danger` |
| `size` | `sm` `md` `lg` |
| `options` | `{ label: string, value: string }[]` |
| `clearable` | `boolean` |

---

## Checkbox

Source: `packages/widelab-design-system/src/components/checkbox/`

```tsx
import { Checkbox } from '@widelab-development/design-system'

<Checkbox label="Accept terms" description="Required to continue" checked={checked} onCheckedChange={setChecked} />
```

| Prop | Values |
|------|--------|
| `variant` | `primary` `danger` |
| `size` | `sm` `lg` |

Sub-components: `Checkbox.Group`, `Checkbox.Label`, `Checkbox.Description`

---

## Radio

Source: `packages/widelab-design-system/src/components/radio/`

```tsx
import { Radio } from '@widelab-development/design-system'
import * as RadioGroup from '@radix-ui/react-radio-group'

<Radio.Group value={val} onValueChange={setVal}>
  <Radio value="a" label="Option A" />
  <Radio value="b" label="Option B" />
</Radio.Group>
```

| Prop | Values |
|------|--------|
| `variant` | `primary` `danger` |
| `size` | `sm` `lg` |

Sub-components: `Radio.Group`, `Radio.Label`, `Radio.Description`

---

## Switch

Source: `packages/widelab-design-system/src/components/switch/`

```tsx
import { Switch } from '@widelab-development/design-system'

<Switch label="Enable notifications" labelPosition="right" checked={on} onCheckedChange={setOn} />
```

| Prop | Values |
|------|--------|
| `size` | `sm` `lg` |
| `labelPosition` | `left` `right` |

Sub-components: `Switch.Label`

---

## Tabs

Source: `packages/widelab-design-system/src/components/tabs/`

```tsx
import { Tabs, TabsList, TabsItem, TabsLabel, TabsContent } from '@widelab-development/design-system'

<Tabs defaultValue="overview" type="regular">
  <TabsList>
    <TabsItem value="overview"><TabsLabel>Overview</TabsLabel></TabsItem>
    <TabsItem value="details"><TabsLabel>Details</TabsLabel></TabsItem>
  </TabsList>
  <TabsContent value="overview">...</TabsContent>
  <TabsContent value="details">...</TabsContent>
</Tabs>
```

| Prop | Values |
|------|--------|
| `type` | `regular` `fullWidth` `pill` |
| `size` | `sm` `lg` |

Sub-components: `TabsList`, `TabsItem`, `TabsLabel`, `TabsContent`, `TabsCount`, `TabsIcon`

---

## Modal

Source: `packages/widelab-design-system/src/components/modal/`

```tsx
import { Modal, Button } from '@widelab-development/design-system'

<Modal.Root>
  <Modal.Trigger asChild>
    <Button variant="primary">Open modal</Button>
  </Modal.Trigger>
  <Modal.Container size="md">
    <Modal.Header>
      <Modal.Title>Title</Modal.Title>
    </Modal.Header>
    <Modal.Content>Body content here.</Modal.Content>
    <Modal.Footer>
      <Modal.Close asChild>
        <Button variant="secondary">Cancel</Button>
      </Modal.Close>
      <Button variant="primary">Confirm</Button>
    </Modal.Footer>
  </Modal.Container>
</Modal.Root>
```

| Prop | Values |
|------|--------|
| `size` (on Container) | `md` `lg` |

Sub-components: `Modal.Root`, `Modal.Trigger`, `Modal.Container`, `Modal.Header`, `Modal.Title`, `Modal.Content`, `Modal.Footer`, `Modal.Close`, `Modal.Overlay`, `Modal.Description`

---

## InlineAlert

Source: `packages/widelab-design-system/src/components/inline-alert/`

```tsx
import { InlineAlert } from '@widelab-development/design-system'

<InlineAlert variant="success" orientation="horizontal">
  <InlineAlert.Title>Saved</InlineAlert.Title>
  <InlineAlert.Message>Your changes have been saved.</InlineAlert.Message>
</InlineAlert>
```

| Prop | Values |
|------|--------|
| `variant` | `info` `success` `warning` `error` |
| `orientation` | `horizontal` `vertical` |

Sub-components: `InlineAlert.Title`, `InlineAlert.Message`, `InlineAlert.Action`

---

## Tooltip

Source: `packages/widelab-design-system/src/components/tooltip/`

```tsx
import { Tooltip, Button } from '@widelab-development/design-system'

<Tooltip>
  <Tooltip.Trigger asChild>
    <Button variant="secondary">Hover me</Button>
  </Tooltip.Trigger>
  <Tooltip.Content>
    <Tooltip.Label>Helpful hint</Tooltip.Label>
  </Tooltip.Content>
</Tooltip>
```

| Prop | Values |
|------|--------|
| `variant` | `default` `inverse` |
| `arrow` | `boolean` (default `true`) |
| `delayDuration` | `number` (default `100`) |

Sub-components: `Tooltip.Trigger`, `Tooltip.Content`, `Tooltip.Label`, `Tooltip.Description`, `Tooltip.Portal`

---

## Toast

Source: `packages/widelab-design-system/src/components/toast/`

Wrap your app with `ToastProvider`, then call `useToast()` to trigger toasts.

```tsx
import { ToastProvider, useToast } from '@widelab-development/design-system'

// In main.tsx or App.tsx root:
<ToastProvider position="top-right">
  <App />
</ToastProvider>

// In any component:
const toast = useToast()
toast.show({ content: 'Saved!', status: 'success' })
```

| `status` | `neutral` `info` `success` `error` |
|----------|--------------------------------------|
| `variant` | `basic` `expanded` |
| `position` | `top-right` `top-left` `bottom-right` `bottom-left` `top-center` |

Sub-components: `Toast.Message`, `Toast.Description`, `Toast.Action`

---

## Accordion

Source: `packages/widelab-design-system/src/components/accordion/`

```tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@widelab-development/design-system'

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Question</AccordionTrigger>
    <AccordionContent>Answer</AccordionContent>
  </AccordionItem>
</Accordion>
```

Built on Radix UI Accordion — accepts all Radix props (`type`, `collapsible`, `defaultValue`).

Sub-components: `AccordionItem`, `AccordionTrigger`, `AccordionContent`, `AccordionTitle`, `AccordionCaption`, `AccordionIcon`

---

## Avatar

Source: `packages/widelab-design-system/src/components/avatar/`

```tsx
import { Avatar } from '@widelab-development/design-system'

<Avatar size="md" shape="round">
  <Avatar.Image src="/photo.jpg" alt="Jane Doe" />
  <Avatar.Initials>JD</Avatar.Initials>
</Avatar>
```

| Prop | Values |
|------|--------|
| `size` | `xs` `sm` `md` `lg` `xl` `2xl` |
| `shape` | `round` `square` |
| `status` | passed via `Avatar.Status` sub-component |

Sub-components: `Avatar.Image`, `Avatar.Initials`, `Avatar.Icon`, `Avatar.Status`, `Avatar.More`

```tsx
// Group of avatars
<AvatarGroup size="md">
  <Avatar><Avatar.Image src="..." alt="..." /></Avatar>
  <Avatar><Avatar.Initials>AB</Avatar.Initials></Avatar>
</AvatarGroup>
```

---

## DropdownMenu

Source: `packages/widelab-design-system/src/components/dropdown/`

```tsx
import { DropdownMenu, Button } from '@widelab-development/design-system'

<DropdownMenu>
  <DropdownMenu.Trigger asChild>
    <Button variant="secondary">Actions</Button>
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Item onSelect={() => {}}>Edit</DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item onSelect={() => {}}>Delete</DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu>
```

Sub-components: `DropdownMenu.Trigger`, `DropdownMenu.Content`, `DropdownMenu.Item`, `DropdownMenu.Label`, `DropdownMenu.Separator`, `DropdownMenu.Group`, `DropdownMenu.CheckboxItem`, `DropdownMenu.RadioGroup`

---

## Chip

Source: `packages/widelab-design-system/src/components/chip/`

```tsx
import { Chip } from '@widelab-development/design-system'

<Chip variant="primary" preset="filled" size="md">Label</Chip>
```

| Prop | Values |
|------|--------|
| `variant` | `primary` `secondary` |
| `preset` | `filled` `border` |
| `size` | `sm` `md` `lg` |

Sub-components: `Chip.Icon`

---

## Tag

Source: `packages/widelab-design-system/src/components/tag/`

```tsx
import { Tag } from '@widelab-development/design-system'

<Tag color="blue" size="md" preset="filled">Label</Tag>
```

| Prop | Values |
|------|--------|
| `color` | `brand` `red` `pink` `violet` `purple` `indigo` `blue` `cyan` |
| `size` | `sm` `md` `lg` |
| `preset` | `filled` `border` |
| `rounded` | `boolean` |

Sub-components: `Tag.Icon`, `Tag.IconButton`

---

## Pagination

Source: `packages/widelab-design-system/src/components/pagination/`

```tsx
import { Pagination } from '@widelab-development/design-system'

<Pagination totalItems={100} itemsPerPage={10} currentPage={page} onPageChange={setPage} />
```

Sub-components: `Pagination.Numbers`, `Pagination.Overflow`, `Pagination.RowsPerPage`

---

## ProgressBar

Source: `packages/widelab-design-system/src/components/progress-bar/`

```tsx
import { ProgressBar } from '@widelab-development/design-system'

<ProgressBar value={65} max={100} />
```

---

## Search

Source: `packages/widelab-design-system/src/components/search/`

```tsx
import { Search } from '@widelab-development/design-system'

<Search placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} />
```

---

## Divider

Source: `packages/widelab-design-system/src/components/divider/`

```tsx
import { Divider } from '@widelab-development/design-system'

<Divider />
<Divider emphasis="strong" />
```

---

## Icons

Source: `packages/widelab-design-system/src/icons/`

All icons are named `Icon{Name}` and are standard SVG React components.

```tsx
import { IconSearch, IconClose, IconChevronDown } from '@widelab-development/design-system'

<IconSearch className="w-5 h-5" />
```

Full icon list: `packages/widelab-design-system/src/icons/index.ts`
