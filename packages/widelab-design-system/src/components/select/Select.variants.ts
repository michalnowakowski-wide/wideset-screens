import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const selectTriggerVariants = cva(
  cn(
    'text-static-strong relative flex w-64 items-center justify-between overflow-hidden outline-hidden',
    'data-[placeholder]:text-static-subtle',
    'data-[disabled=true]:text-static-subtle',
    'data-[disabled=true]:border-dynamic-secondary-disabled data-[disabled=true]:bg-static-alpha-subtle',
    'data-[disabled=true]:hover:not-focus-visible:border-dynamic-secondary-disabled',
    'data-[disabled=true]:active:border-dynamic-secondary-disabled',
    'data-[disabled=true]:focus-visible:not-active:border-dynamic-secondary-disabled',
  ),
  {
    variants: {
      preset: {
        border: cn(
          'bg-static-highlight-base border-dynamic-secondary-default shadow-forms-base border',
        ),
        ghost: cn('border border-transparent bg-transparent'),
      },
      variant: {
        primary: cn(
          'hover:not-focus-visible:not-data-[disabled=true]:border-dynamic-secondary-hover',
          'active:not-data-[disabled=true]:border-dynamic-secondary-pressed',
          'focus-visible:not-active:border-dynamic-primary-strong-default focus-visible:not-active:shadow-forms-active',
        ),
        danger: cn(
          'hover:not-focus-visible:not-data-[disabled=true]:border-dynamic-danger-strong-hover',
          'active:not-data-[disabled=true]:border-dynamic-danger-strong-pressed',
          'focus-visible:not-active:border-dynamic-danger-strong-default focus-visible:not-active:shadow-forms-active-danger',
        ),
      },
      size: {
        sm: 'typography-label-sm h-forms-sm max-h-forms-sm rounded-control-lg px-7',
        md: 'typography-label-sm h-forms-md max-h-forms-md rounded-control-lg px-9',
        lg: 'typography-label-md h-forms-lg max-h-forms-lg rounded-control-xl px-9',
      },
    },
    compoundVariants: [
      {
        preset: 'border',
        variant: 'danger',
        className: 'border-dynamic-danger-strong-default',
      },
      {
        preset: 'ghost',
        variant: 'danger',
        className: 'not-data-[disabled=true]:border-dynamic-danger-strong-default',
      },
    ],
    defaultVariants: {
      preset: 'border',
      variant: 'primary',
      size: 'md',
    },
  },
);

export const selectTriggerIconVariants = cva(
  'text-dynamic-secondary-default data-[disabled=true]:text-dynamic-secondary-disabled size-9 shrink-0',
  {
    variants: {
      size: {
        sm: '-mr-3 ml-5',
        md: '-mr-4 ml-6',
        lg: '-mr-3 ml-7',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const selectContentVariants = cva(
  cn(
    'rounded-control-medium z-50 overflow-hidden',
    'bg-static-overlay drop-shadow-elevation-md',
    'animate-in fade-in-0 zoom-in-95',
    'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
  ),
  {
    variants: {
      position: {
        popper: cn(
          'data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1',
          'w-full min-w-[var(--radix-select-trigger-width)]',
        ),
        'item-aligned': '',
      },
    },
    defaultVariants: {
      position: 'popper',
    },
  },
);

export const selectClearButtonVariants = cva('absolute top-1/2 -translate-y-1/2 rounded-full p-0', {
  variants: {
    size: {
      sm: 'size-11',
      md: 'size-13',
      lg: 'size-14',
    },
    hideArrow: {
      true: '',
      false: '',
    },
  },
  compoundVariants: [
    {
      size: 'sm',
      hideArrow: true,
      className: 'right-6',
    },
    {
      size: 'sm',
      hideArrow: false,
      className: 'right-13',
    },
    {
      size: 'md',
      hideArrow: true,
      className: 'right-7',
    },
    {
      size: 'md',
      hideArrow: false,
      className: 'right-15',
    },
    {
      size: 'lg',
      hideArrow: true,
      className: 'right-7',
    },
    {
      size: 'lg',
      hideArrow: false,
      className: 'right-17',
    },
  ],
  defaultVariants: {
    size: 'md',
    hideArrow: false,
  },
});

export const selectClearButtonIconVariants = cva('w-auto p-0', {
  variants: {
    size: {
      sm: 'size-9',
      md: 'size-9',
      lg: 'size-11',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const selectValueLeftPaddingVariants = cva('', {
  variants: {
    size: {
      sm: 'pl-5',
      md: 'pl-7',
      lg: 'pl-7',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const selectValueRightPaddingVariants = cva('', {
  variants: {
    size: {
      sm: 'pr-11',
      md: 'pr-16',
      lg: 'pr-19',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const selectValuePrefixVariants = cva(
  'text-static-subtle border-static-base data-[disabled=true]:border-static-base flex h-full shrink-0 items-center justify-center border-r data-[disabled=true]:opacity-50',
  {
    variants: {
      size: {
        sm: 'mr-5 -ml-6 px-4',
        md: 'mr-7 -ml-8 px-5',
        lg: 'mr-7 -ml-8 px-7',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);
