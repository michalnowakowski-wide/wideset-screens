import { cva } from 'class-variance-authority';

export const progressTrackerStepVariants = cva(
  'outline-dynamic-primary-default h-3 w-full rounded-full outline-offset-2 transition-colors focus-visible:outline-2',
  {
    variants: {
      status: {
        incompleted: 'bg-dynamic-border-secondary-default',
        completed: 'bg-dynamic-success-default',
        active: 'bg-dynamic-primary-default',
        error: 'bg-dynamic-danger-default',
      },
      interactive: {
        true: 'cursor-pointer',
        false: '',
      },
    },
    compoundVariants: [
      {
        interactive: true,
        status: 'incompleted',
        class: 'hover:bg-dynamic-border-secondary-hover active:bg-dynamic-border-secondary-pressed',
      },
      {
        interactive: true,
        status: 'completed',
        class: 'hover:bg-dynamic-success-hover active:bg-dynamic-success-pressed',
      },
      {
        interactive: true,
        status: 'active',
        class: 'hover:bg-dynamic-primary-hover active:bg-dynamic-primary-pressed',
      },
      {
        interactive: true,
        status: 'error',
        class: 'hover:bg-dynamic-danger-hover active:bg-dynamic-danger-pressed',
      },
    ],
    defaultVariants: {
      status: 'incompleted',
      interactive: false,
    },
  },
);
