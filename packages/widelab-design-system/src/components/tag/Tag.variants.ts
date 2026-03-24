import { cva } from 'class-variance-authority';

export const tagVariants = cva('inline-flex w-fit items-center border', {
  variants: {
    size: {
      sm: 'typography-caption-strong-md h-11 gap-2',
      md: 'typography-label-strong-sm h-12 gap-3',
      lg: 'typography-label-strong-sm h-13 gap-3',
    },
    color: {
      brand: 'text-non-semantic-brand-on-subtle',
      red: 'text-non-semantic-red-on-subtle',
      pink: 'text-non-semantic-pink-on-subtle',
      violet: 'text-non-semantic-violet-on-subtle',
      purple: 'text-non-semantic-purple-on-subtle',
      indigo: 'text-non-semantic-indigo-on-subtle',
      blue: 'text-non-semantic-blue-on-subtle',
      cyan: 'text-non-semantic-cyan-on-subtle',
      teal: 'text-non-semantic-teal-on-subtle',
      green: 'text-non-semantic-green-on-subtle',
      lime: 'text-non-semantic-lime-on-subtle',
      yellow: 'text-non-semantic-yellow-on-subtle',
      orange: 'text-non-semantic-orange-on-subtle',
      secondary: 'text-dynamic-secondary-default',
    },
    preset: {
      filled: 'border-transparent',
      border: 'bg-static-highlight-subtle',
    },
    rounded: {
      true: 'rounded-control-full',
      false: '',
    },
    truncate: {
      true: 'max-w-full min-w-0',
      false: 'whitespace-nowrap',
    },
    iconOnly: {
      true: 'justify-center',
      false: '',
    },
  },
  compoundVariants: [
    {
      iconOnly: false,
      size: 'sm',
      className: 'px-4',
    },
    {
      iconOnly: false,
      size: 'md',
      className: 'px-5',
    },
    {
      iconOnly: false,
      size: 'lg',
      className: 'px-6',
    },
    {
      iconOnly: true,
      size: 'sm',
      className: 'w-11 px-0',
    },
    {
      iconOnly: true,
      size: 'md',
      className: 'w-12 px-0',
    },
    {
      iconOnly: true,
      size: 'lg',
      className: 'w-13 px-0',
    },
    {
      size: ['lg', 'md'],
      rounded: false,
      className: 'rounded-control-md',
    },
    {
      size: 'sm',
      rounded: false,
      className: 'rounded-control-sm',
    },
    {
      color: 'brand',
      preset: 'filled',
      className: 'bg-non-semantic-brand-subtle',
    },
    {
      color: 'red',
      preset: 'filled',
      className: 'bg-non-semantic-red-subtle',
    },
    {
      color: 'pink',
      preset: 'filled',
      className: 'bg-non-semantic-pink-subtle',
    },
    {
      color: 'violet',
      preset: 'filled',
      className: 'bg-non-semantic-violet-subtle',
    },
    {
      color: 'purple',
      preset: 'filled',
      className: 'bg-non-semantic-purple-subtle',
    },
    {
      color: 'indigo',
      preset: 'filled',
      className: 'bg-non-semantic-indigo-subtle',
    },
    {
      color: 'blue',
      preset: 'filled',
      className: 'bg-non-semantic-blue-subtle',
    },
    {
      color: 'cyan',
      preset: 'filled',
      className: 'bg-non-semantic-cyan-subtle',
    },
    {
      color: 'teal',
      preset: 'filled',
      className: 'bg-non-semantic-teal-subtle',
    },
    {
      color: 'green',
      preset: 'filled',
      className: 'bg-non-semantic-green-subtle',
    },
    {
      color: 'lime',
      preset: 'filled',
      className: 'bg-non-semantic-lime-subtle',
    },
    {
      color: 'yellow',
      preset: 'filled',
      className: 'bg-non-semantic-yellow-subtle',
    },
    {
      color: 'orange',
      preset: 'filled',
      className: 'bg-non-semantic-orange-subtle',
    },
    {
      color: 'secondary',
      preset: 'filled',
      className: 'bg-dynamic-secondary-alpha-strong-default',
    },
    {
      color: 'brand',
      preset: 'border',
      className: 'border-non-semantic-brand-default',
    },
    {
      color: 'red',
      preset: 'border',
      className: 'border-non-semantic-red-default',
    },
    {
      color: 'pink',
      preset: 'border',
      className: 'border-non-semantic-pink-default',
    },
    {
      color: 'violet',
      preset: 'border',
      className: 'border-non-semantic-violet-default',
    },
    {
      color: 'purple',
      preset: 'border',
      className: 'border-non-semantic-purple-default',
    },
    {
      color: 'indigo',
      preset: 'border',
      className: 'border-non-semantic-indigo-default',
    },
    {
      color: 'blue',
      preset: 'border',
      className: 'border-non-semantic-blue-default',
    },
    {
      color: 'cyan',
      preset: 'border',
      className: 'border-non-semantic-cyan-default',
    },
    {
      color: 'teal',
      preset: 'border',
      className: 'border-non-semantic-teal-default',
    },
    {
      color: 'green',
      preset: 'border',
      className: 'border-non-semantic-green-default',
    },
    {
      color: 'lime',
      preset: 'border',
      className: 'border-non-semantic-lime-default',
    },
    {
      color: 'yellow',
      preset: 'border',
      className: 'border-non-semantic-yellow-default',
    },
    {
      color: 'orange',
      preset: 'border',
      className: 'border-non-semantic-orange-default',
    },
  ],
  defaultVariants: {
    size: 'md',
    color: 'brand',
    preset: 'filled',
    rounded: false,
    truncate: false,
    iconOnly: false,
  },
});

export const iconVariants = cva('', {
  variants: {
    size: {
      sm: 'h-7 w-7',
      md: 'h-8 w-8',
      lg: 'h-9 w-9',
    },
    color: {
      brand: 'text-non-semantic-brand-on-subtle',
      red: 'text-non-semantic-red-on-subtle',
      pink: 'text-non-semantic-pink-on-subtle',
      violet: 'text-non-semantic-violet-on-subtle',
      purple: 'text-non-semantic-purple-on-subtle',
      indigo: 'text-non-semantic-indigo-on-subtle',
      blue: 'text-non-semantic-blue-on-subtle',
      cyan: 'text-non-semantic-cyan-on-subtle',
      teal: 'text-non-semantic-teal-on-subtle',
      green: 'text-non-semantic-green-on-subtle',
      lime: 'text-non-semantic-lime-on-subtle',
      yellow: 'text-non-semantic-yellow-on-subtle',
      orange: 'text-non-semantic-orange-on-subtle',
      secondary: 'text-dynamic-secondary-default',
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'brand',
  },
});

export const iconButtonVariants = cva('rounded-full p-0', {
  variants: {
    size: {
      sm: 'size-9',
      md: 'size-10',
      lg: 'size-12',
    },
  },
});

export const iconButtonIconVariants = cva('w-auto p-0', {
  variants: {
    size: {
      sm: 'size-6',
      md: 'size-7',
      lg: 'size-9',
    },
    color: {
      brand: 'text-non-semantic-brand-on-subtle',
      red: 'text-non-semantic-red-on-subtle',
      pink: 'text-non-semantic-pink-on-subtle',
      violet: 'text-non-semantic-violet-on-subtle',
      purple: 'text-non-semantic-purple-on-subtle',
      indigo: 'text-non-semantic-indigo-on-subtle',
      blue: 'text-non-semantic-blue-on-subtle',
      cyan: 'text-non-semantic-cyan-on-subtle',
      teal: 'text-non-semantic-teal-on-subtle',
      green: 'text-non-semantic-green-on-subtle',
      lime: 'text-non-semantic-lime-on-subtle',
      yellow: 'text-non-semantic-yellow-on-subtle',
      orange: 'text-non-semantic-orange-on-subtle',
      secondary: 'text-dynamic-secondary-default',
    },
  },
  defaultVariants: {
    size: 'md',
    color: 'brand',
  },
});
