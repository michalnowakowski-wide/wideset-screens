import { cva } from 'class-variance-authority';

export const tileVariants = cva(
  `bg-static-highlight-base rounded-container-sm flex min-h-20 gap-7 border px-9 py-7`,
  {
    variants: {
      disabled: {
        true: 'is-disabled group border-dynamic-secondary-disabled pointer-events-none',
        false: 'border-dynamic-secondary-default',
      },
      selected: {
        true: 'border-dynamic-primary-strong-default outline-dynamic-primary-default/20 outline-2',
        false: '',
      },
      isInteractive: {
        true: 'focus-visible:outline-dynamic-primary-default focus-visible:wds-focus-visible cursor-pointer',
        false: '',
      },
    },
    compoundVariants: [
      {
        isInteractive: true,
        disabled: false,
        selected: false,
        className: 'hover:border-dynamic-secondary-hover active:border-dynamic-secondary-pressed',
      },
      {
        isInteractive: true,
        disabled: false,
        selected: true,
        className:
          'hover:border-dynamic-primary-strong-hover active:border-dynamic-primary-strong-pressed',
      },
    ],
    defaultVariants: {
      disabled: false,
      selected: false,
      isInteractive: false,
    },
  },
);
