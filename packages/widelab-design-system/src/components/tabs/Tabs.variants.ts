import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const tabsVariants = cva(`text-static-base flex flex-col`, {
  variants: {
    type: {
      regular: '',
      fullWidth: 'w-full flex-1 justify-stretch',
      pill: '',
    },
    size: {
      sm: '',
      lg: '',
    },
  },
  defaultVariants: {
    type: 'regular',
    size: 'sm',
  },
});

export const tabsListVariants = cva('flex', {
  variants: {
    type: {
      regular: 'w-fit gap-12',
      fullWidth: 'w-full justify-stretch',
      pill: 'w-fit gap-5',
    },
    size: {
      sm: '',
      lg: '',
    },
  },
  defaultVariants: {
    type: 'regular',
    size: 'sm',
  },
});

export const tabsItemVariants = cva(
  cn(
    'text-static-base focus-visible:wds-focus-visible outline-dynamic-primary-default box-border flex cursor-pointer items-center justify-center gap-5 transition-colors',
    'disabled:text-static-subtle disabled:pointer-events-none disabled:cursor-not-allowed',
  ),
  {
    variants: {
      type: {
        regular: cn(
          '-mb-[1px] border-b-2 border-b-transparent',
          'hover:border-dynamic-secondary-hover',
          'aria-[selected=true]:border-dynamic-secondary-strong-default',
        ),
        fullWidth: cn(
          '-mb-[1px] flex-1 border-b-2 border-b-transparent',
          'hover:border-dynamic-secondary-hover',
          'aria-[selected=true]:border-dynamic-secondary-strong-default',
        ),
        pill: cn(
          'rounded-control-full border-dynamic-secondary-default border-1',
          'hover:border-dynamic-secondary-hover',
          'aria-[selected=true]:not-focus-visible:bg-dynamic-primary-alpha-strong-default aria-[selected=true]:text-dynamic-primary-default aria-[selected=true]:border-transparent',
          'focus-visible:border-transparent',
        ),
      },
      size: {
        sm: 'typography-label-strong-sm',
        lg: 'typography-label-strong-md',
      },
    },
    compoundVariants: [
      {
        type: ['regular', 'fullWidth'],
        size: 'sm',
        className: 'py-5',
      },
      {
        type: ['regular', 'fullWidth'],
        size: 'lg',
        className: 'py-7',
      },
      {
        type: 'pill',
        size: 'sm',
        className: 'px-5 py-3',
      },
      {
        type: 'pill',
        size: 'lg',
        className: 'px-9 py-4',
      },
    ],
    defaultVariants: {
      type: 'regular',
      size: 'sm',
    },
  },
);
