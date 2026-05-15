import { cva } from 'class-variance-authority';

export const badgeVariants = cva(
  'inline-flex shrink-0 items-center justify-center gap-1 outline-offset-2 outline-black focus-visible:outline-2',
  {
    variants: {
      color: {
        negative: 'bg-semantic-inverse-negative text-semantic-on-inverse-negative',
        positive: 'bg-semantic-inverse-positive text-semantic-on-inverse-positive',
        notice: 'bg-semantic-inverse-notice text-semantic-on-inverse-notice',
        info: 'bg-semantic-inverse-info text-semantic-on-inverse-info',
        neutral: 'bg-semantic-inverse-neutral text-semantic-on-inverse-neutral',
        purple: 'bg-non-semantic-purple-strong text-non-semantic-purple-on-strong',
      },
      size: {
        sm: 'typography-caption-strong-md h-11 min-w-11 gap-2 p-1 px-4',
        md: 'typography-label-strong-sm h-12 min-w-12 gap-3 px-4',
        lg: 'typography-label-strong-sm h-13 min-w-13 gap-3 px-5',
      },
      shape: {
        square: 'rounded-control-md',
        round: 'rounded-control-full',
      },
      emphasis: {
        low: '',
        high: '',
      },
    },
    defaultVariants: {
      color: 'neutral',
      shape: 'square',
      size: 'md',
      emphasis: 'low',
    },
    compoundVariants: [
      {
        color: 'negative',
        emphasis: 'low',
        className: 'bg-semantic-negative text-semantic-on-subtle-negative',
      },
      {
        color: 'positive',
        emphasis: 'low',
        className: 'bg-semantic-positive text-semantic-on-subtle-positive',
      },
      {
        color: 'notice',
        emphasis: 'low',
        className: 'bg-semantic-notice text-semantic-on-subtle-notice',
      },
      {
        color: 'info',
        emphasis: 'low',
        className: 'bg-semantic-info text-semantic-on-subtle-info',
      },
      {
        color: 'neutral',
        emphasis: 'low',
        className: 'bg-semantic-neutral text-semantic-on-subtle-neutral',
      },
      {
        color: 'purple',
        emphasis: 'low',
        className: 'bg-non-semantic-purple-subtle text-non-semantic-purple-on-subtle',
      },
    ],
  },
);

export const iconVariants = cva(``, {
  variants: {
    size: {
      sm: 'h-7 w-7',
      md: 'h-8 w-8',
      lg: 'h-9 w-9',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
