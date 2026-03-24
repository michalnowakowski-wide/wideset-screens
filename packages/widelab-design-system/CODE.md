# Code Guidelines

## Component Organization

Components and related files should live in a single folder. Example structure (not all files are always needed):

```
src/components/
  └── avatar/
      ├── Avatar.tsx                # Main component
      ├── AvatarStatus.tsx          # Subcomponent
      ├── Avatar.types.ts           # Component and subcomponent specific types
      ├── Avatar.stories.tsx        # Storybook stories
      ├── Avatar.test.tsx           # Tests for main component
      ├── Avatar.logic.tsx          # Utils, functions, helpers etc.
      ├── Avatar.variants.ts        # CVA variants for main component (if needed)
      └── Avatar.hooks.tsx          # Advanced hooks
```

## File Structure

- `src/components/` — active DS components under development.
- `src/components/deprecated/` — components being migrated; once migration is complete, all components should reside in `src/components/`.
- `src/index.ts` — exports all components and related types that should be included in the build/package.

## Type Definitions (TypeScript)

Component types go in `Component.types.ts`.

Extend native HTML or Radix primitive types wherever possible:

```typescript
// Native HTML element
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

// Radix primitive
type AccordionProps = ComponentProps<typeof RadixAccordion.Root> &
  CommonProps;
```

## Component Patterns

### Composition

Prefer flexible, composable components that can be arranged in JSX as needed.

**Do:**

```tsx
<Button>
  <Button.Icon icon="check" />
  Click me
</Button>
```

**Don't:**

```tsx
<Button icon={IconCheck} label="Click me" />
```

### Compound Components

Assign subcomponents as properties of the main component:

```typescript
Button.Icon = ButtonIcon;
```

### HTMLAttributes & Ref Forwarding

Components should accept native HTML attributes and forward refs:

```tsx
export type ActionBarProps = HTMLAttributes<HTMLDivElement>;

export const ActionBar = ({ className, children, ...props }: ActionBarProps) => (
  <div className={...} {...props}>
    {children}
  </div>
);
```

For components wrapping primitives, use `React.forwardRef`:

```tsx
const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(({ ..., ...props }, ref) => {
  return (
    <SwitchPrimitive.Root ref={ref} {...props} />
  );
});
```

## Code Style

- Follow ESLint + Prettier rules.
- Keep JSX and Tailwind formatting readable.
- Avoid inline logic in JSX — prefer helper functions or hooks.

## Design Tokens

All styles (colors, typography, spacing, radii, etc.) come from design tokens. Avoid magic values — always use tokens:

```tsx
// Do
className="text-static-strong"
className="bg-dynamic-primary-default"
className="bg-semantic-inverse-negative"

// Don't
className="text-gray-900"
className="bg-blue-500"
```

## Testing

- Every component should have unit tests (`.test.tsx`).
- Use snapshot tests and commit snapshots to version control — this catches regressions and unexpected changes in components.

## Code Reviews with CodeRabbit

This repository uses [CodeRabbit](https://coderabbit.ai) for automated code reviews. When you push a branch to the remote repository, a Pull Request will be automatically created as a draft.

**Important notes:**
- The PR will be created automatically when you push your branch to remote
- The PR is created as the person whose Personal Access Token (PAT) is configured in the repository secrets (`PR_AUTHOR_CODE_RABBIT_TOKEN`)
- PRs are created as drafts by default - remember to mark them as ready for review when you're done
- The base branch for PRs is `develop`

### Branch Convention

When creating branches for your work:
- ✅ **Do**: Use descriptive branch names (e.g., `feature/add-button-component`, `fix/accordion-styling`)
- ❌ **Don't**: Use `main` or `develop` as branch names (these are ignored by the auto-PR workflow)
- ❌ **Don't**: Use branches starting with `dependabot/` prefix (these are excluded from auto-PR creation)

The workflow automatically creates PRs for all branches except `main`, `develop`, and branches starting with `dependabot/`.
