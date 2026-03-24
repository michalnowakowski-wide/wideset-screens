import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const progressStepperVariants = cva('flex w-full', {
  variants: {
    orientation: {
      horizontal: 'items-center justify-between gap-12',
      vertical: 'flex-col gap-3',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
});

export const progressStepperStepVariants = cva(
  cn(
    'flex w-full items-center gap-9',
    'rounded-control-md',
    'outline-dynamic-primary-default focus-visible:outline-2 focus-visible:outline-offset-2',
  ),
  {
    variants: {
      status: {
        completed: '',
        incompleted: '',
        active: '',
        error: '',
      },
      disabled: {
        false: '',
        true: 'pointer-events-none',
      },
      withLine: {
        false: '',
        true: 'grow',
      },
      orientation: {
        horizontal: '',
        vertical: 'cursor-pointer',
      },
    },
    compoundVariants: [
      {
        status: 'completed',
        orientation: 'vertical',
        class: 'focus-visible:outline-dynamic-fill-primary-default',
      },
      {
        status: 'incompleted',
        orientation: 'vertical',
        class:
          'hover:bg-dynamic-background-secondary-opacity-default active:bg-dynamic-background-secondary-opacity-hover',
      },
      {
        status: 'active',
        orientation: 'vertical',
        class:
          'bg-dynamic-background-secondary-opacity-default hover:bg-dynamic-background-secondary-opacity-hover active:bg-dynamic-background-secondary-opacity-pressed',
      },
      {
        status: 'error',
        orientation: 'vertical',
        class: 'focus-visible:outline-dynamic-fill-danger-default',
      },
    ],
    defaultVariants: {
      disabled: false,
      withLine: false,
      orientation: 'horizontal',
    },
  },
);

export const progressStepperIconVariants = cva(
  cn(
    'flex shrink-0 items-center justify-center',
    'rounded-full',
    'outline-dynamic-primary-default focus-visible:outline-2 focus-visible:outline-offset-2',
    'typography-body-md',
  ),
  {
    variants: {
      status: {
        completed:
          'bg-dynamic-success-default text-static-text-inverse-strong hover:bg-dynamic-success-hover active:bg-dynamic-success-pressed',
        incompleted:
          'bg-dynamic-background-secondary-opacity-default text-dynamic-on-secondary-default hover:bg-dynamic-background-secondary-opacity-hover active:bg-dynamic-background-secondary-opacity-pressed',
        active:
          'bg-dynamic-background-primary-opacity-default text-dynamic-text-primary-default hover:bg-dynamic-background-primary-opacity-hover active:bg-dynamic-background-primary-opacity-pressed',
        error:
          'bg-dynamic-background-danger-default hover:bg-dynamic-background-danger-hover active:bg-dynamic-background-danger-pressed text-static-text-inverse-strong outline-dynamic-background-danger-default',
      },
      orientation: {
        horizontal: 'size-14',
        vertical: 'size-12',
      },
      disabled: {
        true: 'pointer-events-none',
        false: 'cursor-pointer',
      },
    },
    compoundVariants: [
      {
        status: 'completed',
        disabled: true,
        class: 'bg-dynamic-background-secondary-opacity-default text-dynamic-on-secondary-default',
      },
      {
        status: ['active', 'incompleted'],
        disabled: true,
        class:
          'text-dynamic-on-secondary-disabled border-dynamic-secondary-disabled border bg-transparent',
      },
      {
        orientation: 'vertical',
        status: 'error',
        class: 'bg-static-text-inverse-strong text-dynamic-background-danger-default',
      },
    ],
    defaultVariants: {
      disabled: false,
      orientation: 'horizontal',
    },
  },
);

export const progressStepperIconContentVariants = cva('', {
  variants: {
    orientation: {
      horizontal: 'size-11',
      vertical: 'size-9',
    },
    status: {
      completed: '',
      incompleted: '',
      active: '',
      error: '',
    },
  },
  compoundVariants: [
    {
      orientation: 'vertical',
      status: 'error',
      class: 'size-full',
    },
  ],
  defaultVariants: {
    orientation: 'horizontal',
  },
});
