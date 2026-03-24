import { cva } from 'class-variance-authority';

export const toastVariants = cva(
  'rounded-container-md shadow-elevation-md inline-flex w-full items-center',
  {
    variants: {
      status: {
        neutral: '',
        info: '',
        success: '',
        error: '',
      },
      variant: {
        basic: 'py-5 pr-5 pl-9',
        expanded: 'bg-static-overlay overflow-hidden pt-9',
      },
    },
    compoundVariants: [
      {
        status: 'neutral',
        variant: 'basic',
        className: 'bg-semantic-inverse-neutral text-semantic-on-inverse-neutral',
      },
      {
        status: 'info',
        variant: 'basic',
        className: 'bg-semantic-inverse-info text-semantic-on-inverse-negative',
      },
      {
        status: 'success',
        variant: 'basic',
        className: 'bg-semantic-inverse-positive text-semantic-on-inverse-positive',
      },
      {
        status: 'error',
        variant: 'basic',
        className: 'bg-semantic-inverse-negative text-semantic-on-inverse-negative',
      },
    ],
    defaultVariants: {
      status: 'neutral',
    },
  },
);

export const toastIconExpandedVariants = cva('size-11', {
  variants: {
    status: {
      neutral: '',
      info: 'text-semantic-info',
      success: 'text-semantic-positive',
      error: 'text-semantic-negative',
    },
  },
});
