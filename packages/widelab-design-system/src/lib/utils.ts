import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const twMerge = extendTailwindMerge<string>({
  extend: {
    theme: {
      spacing: [
        'control-xs',
        'control-sm',
        'control-md',
        'control-lg',
        'control-xxl',
        'forms-xs',
        'forms-sm',
        'forms-md',
        'forms-lg',
      ],
    },
    orderSensitiveModifiers: [],
  },
});

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
