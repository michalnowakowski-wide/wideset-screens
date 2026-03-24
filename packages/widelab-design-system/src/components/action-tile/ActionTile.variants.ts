import { cva } from 'class-variance-authority';

export const tileVariants = cva(
  `rounded-container-sm focus-visible:outline-dynamic-primary-default focus-visible:wds-focus-visible flex min-h-20 items-center gap-7 px-9 py-7`,
  {
    variants: {
      style: {
        border:
          'border-dynamic-secondary-default hover:border-dynamic-secondary-hover active:hover:border-dynamic-secondary-pressed bg-static-highlight-base group-[.is-disabled]:border-dynamic-secondary-disabled border',
        filled:
          'bg-dynamic-tertiary-alpha-strong-default active:bg-dynamic-tertiary-alpha-strong-pressed hover:bg-dynamic-tertiary-alpha-strong-hover focus-visible:bg-dynamic-tertiary-alpha-strong-pressed group-[.is-disabled]:bg-static-alpha-subtle',
      },
      disabled: {
        true: 'is-disabled group pointer-events-none',
      },
    },
    defaultVariants: {
      style: 'border',
      disabled: false,
    },
  },
);
