import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const statusModalContainerVariants = cva(
  cn(
    'bg-static-overlay rounded-container-lg shadow-static-interactive-elevation-md fixed top-1/2 left-1/2 z-50 flex w-full max-w-[600px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden',
    'before:absolute before:inset-0 before:z-[-1] before:block before:bg-inherit before:bg-linear-to-b before:content-[""]',
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 duration-200! ease-in-out',
  ),
  {
    variants: {
      status: {
        neutral: '',
        positive: 'before:from-semantic-positive/60',
        notice: 'before:from-semantic-notice/60',
        information: 'before:from-semantic-info/60',
        error: 'before:from-semantic-negative/60',
      },
      orientation: {
        horizontal: 'text-left',
        vertical: 'text-center',
      },
    },
  },
);

export const statusModalIconVariants = cva('', {
  variants: {
    status: {
      positive: '',
      notice: '',
      information: '',
      error: '',
    },
    orientation: {
      horizontal: 'rounded-control-md size-13 p-1.5',
      vertical: 'rounded-control-lg size-18 self-center p-3.5',
    },
  },
  compoundVariants: [
    {
      status: 'positive',
      orientation: 'horizontal',
      className: 'bg-semantic-inverse-positive text-semantic-on-inverse-positive',
    },
    {
      status: 'positive',
      orientation: 'vertical',
      className: 'bg-semantic-positive text-semantic-on-subtle-positive',
    },
    {
      status: 'notice',
      orientation: 'horizontal',
      className: 'bg-semantic-inverse-notice text-semantic-on-inverse-notice',
    },
    {
      status: 'notice',
      orientation: 'vertical',
      className: 'bg-semantic-notice text-semantic-on-subtle-notice',
    },
    {
      status: 'information',
      orientation: 'horizontal',
      className: 'bg-semantic-inverse-info text-semantic-on-inverse-info',
    },
    {
      status: 'information',
      orientation: 'vertical',
      className: 'bg-semantic-info text-semantic-on-subtle-info',
    },
    {
      status: 'error',
      orientation: 'horizontal',
      className: 'bg-semantic-inverse-negative text-semantic-on-inverse-negative',
    },
    {
      status: 'error',
      orientation: 'vertical',
      className: 'bg-semantic-negative text-semantic-on-subtle-negative',
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
  },
});
