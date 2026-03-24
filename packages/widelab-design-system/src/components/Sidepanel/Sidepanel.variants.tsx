import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const sidepanelPanelVariants = cva(
  cn(
    'bg-static-overlay rounded-container-md fixed z-50 flex flex-col overflow-hidden',
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 duration-200! ease-in-out',
  ),
  {
    variants: {
      side: {
        // Note: tailwindcss-animate generates invalid var(-size-8) for negative offsets (top/left),
        // that's the reason translate vars are  directly set to the 8 spacing
        top: 'inset-x-5 top-5 data-[state=closed]:[--tw-exit-translate-y:calc(var(--size-8)*-1)] data-[state=open]:[--tw-enter-translate-y:calc(var(--size-8)*-1)]',
        bottom:
          'data-[state=closed]:slide-out-to-bottom-8 data-[state=open]:slide-in-from-bottom-8 inset-x-5 bottom-5',
        left: 'inset-y-5 left-5 data-[state=closed]:[--tw-exit-translate-x:calc(var(--size-8)*-1)] data-[state=open]:[--tw-enter-translate-x:calc(var(--size-8)*-1)]',
        right:
          'data-[state=closed]:slide-out-to-right-8 data-[state=open]:slide-in-from-right-8 inset-y-5 right-5',
      },
      size: {
        sm: '',
        md: '',
        lg: '',
      },
    },
    compoundVariants: [
      {
        side: ['left', 'right'],
        size: 'sm',
        className: 'max-h-[calc(100vh_-_2*var(--size-5))] w-full max-w-[560px]',
      },
      {
        side: ['left', 'right'],
        size: 'md',
        className: 'max-h-[calc(100vh_-_2*var(--size-5))] w-full max-w-[704px]',
      },
      {
        side: ['left', 'right'],
        size: 'lg',
        className: 'max-h-[calc(100vh_-_2*var(--size-5))] w-full max-w-[960px]',
      },
      {
        side: ['top', 'bottom'],
        size: 'sm',
        className: 'h-full max-h-[560px]',
      },
      {
        side: ['top', 'bottom'],
        size: 'md',
        className: 'h-full max-h-[704px]',
      },
      {
        side: ['top', 'bottom'],
        size: 'lg',
        className: 'h-full max-h-[960px]',
      },
    ],
    defaultVariants: {
      side: 'right',
      size: 'md',
    },
  },
);
