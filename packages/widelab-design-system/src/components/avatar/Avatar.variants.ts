import { cva } from 'class-variance-authority';

export const avatarVariants = cva(
  'bg-static-background text-static-base relative box-content inline-flex shrink-0 items-center justify-center border-white object-cover group-[.is-group]:border-2',
  {
    variants: {
      size: {
        xs: 'typography-caption-sm h-11 w-11 [--mask-edge:0px] [--mask-position:5px] [--mask-radius:4px]',
        sm: 'typography-caption-md h-12 w-12 [--mask-edge:0px] [--mask-position:5px] [--mask-radius:4px]',
        md: 'typography-label-sm h-14 w-14 [--mask-edge:0px] [--mask-position:6px] [--mask-radius:6px]',
        lg: 'typography-label-md h-16 w-16 [--mask-edge:0px] [--mask-position:7px] [--mask-radius:7px]',
        xl: 'typography-label-lg h-18 w-18 [--mask-edge:0px] [--mask-position:8px] [--mask-radius:8px]',
        '2xl':
          'typography-title-lg h-22 w-22 [--mask-edge:0px] [--mask-position:11px] [--mask-radius:11px]',
      },
      shape: {
        round: 'rounded-full',
        square: 'rounded-control-medium',
      },
      hasStatus: {
        true: 'mask-[radial-gradient(circle_at_calc(100%-var(--mask-position))_calc(100%-var(--mask-position)),transparent_var(--mask-radius),black_var(--mask-edge))] [-webkit-mask-image:radial-gradient(circle_at_calc(100%-var(--mask-position))_calc(100%-var(--mask-position)),transparent_var(--mask-radius),black_var(--mask-edge))]',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      shape: 'round',
    },
  },
);

export const groupVariants = cva('is-group group', {
  variants: {
    size: {
      xs: '-space-x-3',
      sm: '-space-x-3',
      md: '-space-x-3',
      lg: '-space-x-5',
      xl: '-space-x-5',
      '2xl': '-space-x-5',
    },
    layout: {
      row: 'flex flex-nowrap items-center whitespace-nowrap',
      grid: 'flex flex-wrap gap-3 space-x-0',
    },
  },
  defaultVariants: {
    size: 'md',
    layout: 'row',
  },
});

export const statusVariants = cva('absolute right-2 bottom-2 rounded-full', {
  variants: {
    size: {
      xs: 'size-4',
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
      xl: 'size-7',
      '2xl': 'size-9',
    },
    status: {
      online: 'bg-semantic-inverse-positive',
      offline: 'bg-semantic-inverse-negative',
      unavailable: 'bg-semantic-inverse-notice',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});
