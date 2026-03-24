## Install & Start

⚠️ Using [Yarn Package Manager](https://yarnpkg.com) is recommended over `npm`.

### Install dependencies

```shell
yarn
```

### Run Storybook in develop mode

```shell
yarn storybook
```

### Run frontend sandbox in develop mode

```shell
yarn dev
```

### Run tests

```shell
# Run all tests once
yarn test

# Run tests in watch mode (re-runs on file changes)
yarn test-watch

# Run specific test file
yarn test src/components/ComponentName.test.tsx
```

## Libraries and technologies used

### Components library

- vite (build tool, with SWC plugin)
- react
- typescript
- radix-ui (headless UI primitives)
- class-variance-authority (variant styling)
- tailwindcss + tailwind-merge + tailwindcss-animate (styling)
- clsx (classname utility)
- cmdk (command palette)
- react-day-picker + date-fns (date components)
- vitest (testing framework)
- @testing-library/react (component testing)
- storybook (component documentation)
- prettier + eslint (code formatting & linting)
- husky + lint-staged (precommit hooks)
- svgr (SVG to React components)

### Sandbox & stories

- reduxjs toolkit (rtk query + slices + listeners middleware - depending on specific project ex. listeners middleware or slices could be removed)
- react-router

## Rules

### Adding New Components

When you create a new component, you must export it from `src/index.ts` and add it to `package.json` exports to make it available to users of the design system.

#### Exporting Components

1. **Export the component** from `src/index.ts`:

   ```typescript
   export { ComponentName } from './components/component-name/ComponentName';
   ```

2. **Export the component's types**:

   ```typescript
   export type { ComponentNameProps } from './components/component-name/ComponentName.types';
   ```

3. **Export subcomponents** (if your component has them):

   ```typescript
   export { ComponentName } from './components/component-name/ComponentName';
   export { ComponentNameSubComponent } from './components/component-name/ComponentNameSubComponent';
   export type { ComponentNameProps, ComponentNameSubComponentProps } from './components/component-name/ComponentName.types';
   ```

4. **Maintain alphabetical order** - Keep exports organized alphabetically for easier maintenance.

#### Example

For a component like `Badge` with a subcomponent `BadgeIcon`:

**In `src/index.ts`:**
```typescript
export { Badge } from './components/badge/Badge';
export type { BadgeContextValue, BadgeProps, IconProps } from './components/badge/Badge.types';
export { BadgeIcon } from './components/badge/BadgeIcon';
```

#### After Adding Exports

1. **Review the changes** - Check `src/index.ts` to ensure exports were added correctly

2. **Build the library** to verify everything works:
   ```bash
   yarn build:lib
   ```

3. **Check that the component is available** in the built `dist/index.mjs` and `dist/index.d.ts` files

4. **Test the import** to ensure it works:
   ```typescript
   import { ComponentName } from '@widelab-development/design-system';
   ```

## Package information

This section explains how to publish and use the Widelab Design System as a private package using GitHub Packages.

### Local Development

To develop locally, use the standard dev command:

```bash
yarn dev
```

This will start the Vite dev server for local development and testing.

### Building the Library

To build the library for publishing:

```bash
yarn build:lib
```

This will:

- Build the library in both ESM and CommonJS formats
- Generate TypeScript type definitions
- Copy CSS files to the dist folder
- Output to the `dist/` directory

The build creates:

- `dist/index.mjs` - ESM bundle
- `dist/index.cjs` - CommonJS bundle
- `dist/index.d.ts` - TypeScript type definitions
- `dist/icons.mjs` - Icons ESM bundle
- `dist/icons.cjs` - Icons CommonJS bundle
- `dist/icons.d.ts` - Icons TypeScript type definitions
- `dist/styles.css` - CSS stylesheet

### Package Structure

The package exports:

- **Main entry**: `dist/index.mjs` (ESM) and `dist/index.cjs` (CommonJS)
- **Types**: `dist/index.d.ts`
- **Icons entry**: `dist/icons.mjs` (ESM) and `dist/icons.cjs` (CommonJS)
- **Icons types**: `dist/icons.d.ts`
- **Styles**: `dist/styles.css`

### Using the Package

#### Installation

**Important**: This is a **private package** hosted on GitHub Packages. To install it:

1. **Users need access to the GitHub repository** (`widelab-development/widelab-design-system`)
2. **Users must authenticate** with GitHub Packages
3. **Users need a GitHub Personal Access Token** with `read:packages` permission

##### Setup for Users

1. **Create `.npmrc` file** in their project root:

   ```
   @widelab-development:registry=https://npm.pkg.github.com
   ```

2. **Create GitHub Personal Access Token** (if they don't have one):
   - Go to [GitHub Settings](https://github.com/settings/tokens) → Developer settings → Personal access tokens → Tokens (classic)
   - Generate new token with `read:packages` scope

3. **Authenticate with GitHub Packages**:

   ```bash
   npm login --scope=@widelab-development --registry=https://npm.pkg.github.com
   ```

   - Username: GitHub username
   - Password: GitHub personal access token
   - Email: GitHub email

4. **Install the package**:
   ```bash
   npm install @widelab-development/design-system
   # or
   yarn add @widelab-development/design-system
   ```

**Managing Access**:

- Go to your GitHub repository → Settings → Packages
- Click on `@widelab-development/design-system` package
- Manage access by adding users or teams who should have access to install this package
- Users need at least **Read** access to the repository to install the package

#### Usage

##### Import Components

Import all components from the main entry point:

```tsx
import { Button, IconButton, Accordion, Tabs } from '@widelab-development/design-system';
import type { ButtonProps, AccordionProps } from '@widelab-development/design-system';
```

##### Import Icons

```tsx
import { IconCheck, IconClose } from '@widelab-development/design-system/icons';
```

##### Import Styles

You need to import the CSS file in your app's entry point:

```tsx
// In your main.tsx or App.tsx
import '@widelab-development/design-system/styles';
```

### Example usage

```tsx
import { Button, Accordion } from '@widelab-development/design-system';

function App() {
  return (
    <div>
      <Button size="lg" preset="filled">
        Click me
      </Button>
      <Accordion>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content here</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
```

### Notes

- The package uses **peer dependencies** for React, so users must install React in their projects
- All Radix UI dependencies and utility libraries (clsx, tailwind-merge, class-variance-authority) are bundled with the package, so users don't need to install them separately
- CSS must be imported separately by users
- TypeScript types are automatically included
