## Tokens update guide

### How to update the CSS files using Figma tokens.

1. Export CSS from Figma, using the **css2variables** plugin.
2. Paste the `tokens_figma.css` to `src/styles/` for reference.
3. Transfer all variables from the `[data-theme='Values']` section into `@theme` section in `src/styles/theme-base-tokens.css`. Make sure the variables are correct (e.g. no commas, like `--border-12,5` - change to `--border-12-5`).
4. Transfer all color variables from the `[data-theme='Light']` section into `@theme` section in `src/styles/theme-light-tokens.css`.
5. Transfer all color variables from the `[data-theme='Dark']` section into `@layer base .dark` section in `src/styles/theme-dark-tokens.css`.
6. Transfer all variables **besides --font-family- ones** from the `[data-theme='Desktop']` sections into `@theme` section in `src/styles/theme-desktop-tokens.css`.
7. Run `yarn generate-semantic-variables`. This will update all semantic variables in the theme-x-semantic.css files, based on the figma tokens imported above.

- The base tokens from theme-base-tokens won't be read by the script - these are base tokens, from which others are generated, they shouldn't be used raw.
- There may be some new tokens, which prefixes are not included in the script. Please double-check, and if there are, add them to the script accordingly / check with Design about the change.

To understand more about the structure and what is the `deprecated` folder for, see the `src/stories/DevGuide.mdx`

## tailwind-merge Configuration

The design system uses `tailwind-merge` to automatically resolve conflicts between Tailwind CSS classes. Custom spacing tokens (like `control-xs`, `forms-md`, etc.) need to be explicitly configured in `src/lib/utils.ts` for `tw-merge` to recognize them as part of the spacing/width/height class groups.

### Important: Updating Custom Size Tokens

**If you add, remove, or rename custom size tokens** (e.g., `control-*`, `forms-*`), you **must** update the `twMerge` configuration in `src/lib/utils.ts`:

```typescript
const twMerge = extendTailwindMerge<string>({
  extend: {
    theme: {
      spacing: [
        'control-xs',
        'control-sm',
        'control-md',
        'control-lg',
        'control-xxl',
        'forms-xs',
        'forms-sm',
        'forms-md',
        'forms-lg',
      ],
    },
  },
});
```
