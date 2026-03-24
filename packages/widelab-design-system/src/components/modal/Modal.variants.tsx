import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const modalContainerVariants = cva(
  cn(
    'rounded-container-md fixed top-1/2 left-1/2 z-50 flex w-full -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden border',
    'bg-static-overlay border-dynamic-secondary-default',
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200! ease-in-out',
  ),
  {
    variants: {
      size: {
        md: 'max-w-[600px]',
        lg: 'max-w-[960px]',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);
