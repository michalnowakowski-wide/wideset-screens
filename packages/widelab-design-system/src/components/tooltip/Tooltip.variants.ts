import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const tooltipContentVariants = cva(
  cn(
    'rounded-control-medium z-50 flex flex-col gap-2 px-5 py-4',
    'animate-in fade-in-0 zoom-in-95',
    'data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95',
  ),
  {
    variants: {
      variant: {
        default: 'bg-static-overlay drop-shadow-elevation-md',
        inverse: 'bg-static-inverse-background drop-shadow-tooltip',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export const tooltipLabelVariants = cva('typography-body-strong-md', {
  variants: {
    variant: {
      default: 'text-static-strong',
      inverse: 'text-static-inverse-strong',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const tooltipDescriptionVariants = cva('typography-body-md', {
  variants: {
    variant: {
      default: 'text-static-subtle',
      inverse: 'text-static-inverse-subtle',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export const tooltipArrowVariants = cva('absolute h-4 w-4 rotate-45', {
  variants: {
    variant: {
      default: 'bg-static-overlay',
      inverse: 'bg-static-inverse-background',
    },
    side: {
      top: '-bottom-[3px] left-1/2 -translate-x-1/2',
      right: 'top-1/2 -left-[3px] -translate-y-1/2',
      bottom: '-top-[3px] left-1/2 -translate-x-1/2',
      left: 'top-1/2 -right-[3px] -translate-y-1/2',
    },
  },
  defaultVariants: {
    variant: 'default',
    side: 'top',
  },
});
