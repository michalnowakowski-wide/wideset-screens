import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

const buttonVariants = cva(
  `relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-md outline-offset-2 outline-black focus-visible:outline-2 disabled:pointer-events-none`,
  {
    variants: {
      variant: {
        primary: '',
        secondary: '',
        danger: '',
        inverse: 'outline-white',
      },
      preset: {
        filled: '',
        border: 'border',
        ghost: '',
        link: cn(
          'h-auto p-0',
          'after:absolute after:right-0 after:bottom-0 after:left-0 after:hidden after:h-px hover:after:block',
        ),
      },
      size: {
        sm: 'typography-label-strong-sm h-6 px-2.5',
        md: 'typography-label-strong-sm h-8 px-3',
        lg: 'typography-label-strong-md h-10 px-4',
      },
    },
    compoundVariants: [
      {
        variant: 'primary',
        preset: 'filled',
        className: `bg-dynamic-background-primary-default text-dynamic-text-on-primary-default hover:bg-dynamic-background-primary-hover hover:text-dynamic-text-on-primary-hover active:bg-dynamic-background-primary-pressed active:text-dynamic-text-on-primary-pressed disabled:bg-dynamic-background-primary-disabled disabled:text-dynamic-text-on-primary-disabled`,
      },
      {
        variant: 'secondary',
        preset: 'filled',
        className: `bg-dynamic-background-secondary-default hover:bg-dynamic-background-secondary-hover hover:text(--color-neutral-0) active:bg-dynamic-background-secondary-pressed disabled:bg-dynamic-background-secondary-disabled text-(--colors-neutral-0) active:text-(--color-neutral-0) disabled:text-(--colors-neutral-400)`,
      },
      {
        variant: 'danger',
        preset: 'filled',
        className: `bg-dynamic-background-danger-default text-dynamic-text-on-danger-default hover:bg-dynamic-background-danger-hover hover:text-dynamic-text-on-danger-hover active:bg-dynamic-background-danger-pressed active:text-dynamic-text-on-danger-pressed disabled:bg-dynamic-background-danger-disabled disabled:text-dynamic-text-on-danger-disabled`,
      },
      {
        variant: 'inverse',
        preset: 'filled',
        className: `bg-dynamic-background-inverse-default text-dynamic-text-on-inverse-default hover:bg-dynamic-background-inverse-hover hover:text-dynamic-text-on-inverse-hover active:bg-dynamic-background-inverse-pressed active:text-dynamic-text-on-inverse-pressed disabled:bg-dynamic-background-inverse-disabled disabled:text-dynamic-text-on-inverse-disabled`,
      },
      {
        variant: 'primary',
        preset: 'border',
        className: `border-dynamic-border-primary-default bg-dynamic-background-primary-opacity-empty-default text-dynamic-text-primary-default hover:border-dynamic-border-primary-hover hover:bg-dynamic-background-primary-opacity-empty-hover hover:text-dynamic-text-primary-hover active:border-dynamic-border-primary-pressed active:bg-dynamic-background-primary-opacity-empty-pressed active:text-dynamic-text-primary-pressed disabled:border-dynamic-border-primary-disabled disabled:text-dynamic-text-primary-disabled`,
      },
      {
        variant: 'secondary',
        preset: 'border',
        className: `border-dynamic-border-secondary-default bg-dynamic-background-secondary-opacity-empty-default text-dynamic-text-secondary-default hover:border-dynamic-border-secondary-hover hover:bg-dynamic-background-secondary-opacity-empty-hover hover:text-dynamic-text-secondary-hover active:border-dynamic-border-secondary-pressed active:bg-dynamic-background-secondary-opacity-empty-pressed active:text-dynamic-text-secondary-pressed disabled:border-dynamic-border-secondary-disabled disabled:text-dynamic-text-secondary-disabled`,
      },
      {
        variant: 'danger',
        preset: 'border',
        className: `border-dynamic-border-danger-default bg-dynamic-background-danger-opacity-empty-default text-dynamic-text-danger-default hover:border-dynamic-border-danger-hover hover:bg-dynamic-background-danger-opacity-empty-hover hover:text-dynamic-text-danger-hover active:border-dynamic-border-danger-pressed active:bg-dynamic-background-danger-opacity-empty-pressed active:text-dynamic-text-danger-pressed disabled:border-dynamic-border-danger-disabled disabled:text-dynamic-text-danger-disabled`,
      },
      {
        variant: 'inverse',
        preset: 'border',
        className: `border-dynamic-border-inverse-default bg-dynamic-background-inverse-opacity-empty-default text-dynamic-text-inverse-default hover:border-dynamic-border-inverse-hover hover:bg-dynamic-background-inverse-opacity-empty-hover hover:text-dynamic-text-inverse-hover active:border-dynamic-border-inverse-pressed active:bg-dynamic-background-inverse-opacity-empty-pressed active:text-dynamic-text-inverse-pressed disabled:border-dynamic-border-inverse-disabled disabled:text-dynamic-text-inverse-disabled`,
      },
      {
        variant: 'primary',
        preset: 'ghost',
        className: `bg-dynamic-background-primary-opacity-empty-default text-dynamic-text-primary-default hover:bg-dynamic-background-primary-opacity-empty-hover hover:text-dynamic-text-primary-hover active:bg-dynamic-background-primary-opacity-empty-pressed active:text-dynamic-text-primary-pressed disabled:text-dynamic-text-primary-disabled`,
      },
      {
        variant: 'secondary',
        preset: 'ghost',
        className: `bg-dynamic-background-secondary-opacity-empty-default text-dynamic-text-secondary-default hover:bg-dynamic-background-secondary-opacity-empty-hover hover:text-dynamic-text-secondary-hover active:bg-dynamic-background-secondary-opacity-empty-pressed active:text-dynamic-text-secondary-pressed disabled:text-dynamic-text-secondary-disabled`,
      },
      {
        variant: 'danger',
        preset: 'ghost',
        className: `bg-dynamic-background-danger-opacity-empty-default text-dynamic-text-danger-default hover:bg-dynamic-background-danger-opacity-empty-hover hover:text-dynamic-text-danger-hover active:bg-dynamic-background-danger-opacity-empty-pressed active:text-dynamic-text-danger-pressed disabled:text-dynamic-text-danger-disabled`,
      },
      {
        variant: 'inverse',
        preset: 'ghost',
        className: `bg-dynamic-background-inverse-opacity-empty-default text-dynamic-text-inverse-default hover:bg-dynamic-background-inverse-opacity-empty-hover hover:text-dynamic-text-inverse-hover active:bg-dynamic-background-inverse-opacity-empty-pressed active:text-dynamic-text-inverse-pressed disabled:text-dynamic-text-inverse-disabled`,
      },
      {
        variant: 'primary',
        preset: 'link',
        className: `text-dynamic-text-primary-default hover:border-dynamic-text-primary-hover hover:text-dynamic-text-primary-hover hover:after:bg-dynamic-text-primary-hover active:border-dynamic-text-primary-pressed active:text-dynamic-text-primary-pressed active:after:bg-dynamic-text-primary-pressed disabled:border-dynamic-text-primary-disabled disabled:text-dynamic-text-primary-disabled disabled:rounded-none`,
      },
      {
        variant: 'secondary',
        preset: 'link',
        className: `text-dynamic-text-secondary-default hover:border-dynamic-text-secondary-hover hover:text-dynamic-text-secondary-hover hover:after:bg-dynamic-text-secondary-hover active:border-dynamic-text-secondary-pressed active:text-dynamic-text-secondary-pressed active:after:bg-dynamic-text-secondary-pressed disabled:border-dynamic-text-secondary-disabled disabled:text-dynamic-text-secondary-disabled disabled:rounded-none`,
      },
      {
        variant: 'danger',
        preset: 'link',
        className: `text-dynamic-text-danger-default hover:border-dynamic-text-danger-hover hover:text-dynamic-text-danger-hover hover:after:bg-dynamic-text-danger-hover active:border-dynamic-text-danger-pressed active:text-dynamic-text-danger-pressed active:after:bg-dynamic-text-danger-pressed disabled:border-dynamic-text-danger-disabled disabled:text-dynamic-text-danger-disabled disabled:rounded-none`,
      },
      {
        variant: 'inverse',
        preset: 'link',
        className: `text-dynamic-text-inverse-default hover:border-dynamic-text-inverse-hover hover:text-dynamic-text-inverse-hover hover:after:bg-dynamic-text-inverse-hover active:border-dynamic-text-inverse-pressed active:text-dynamic-text-inverse-pressed active:after:bg-dynamic-text-inverse-pressed disabled:border-dynamic-text-inverse-disabled disabled:text-dynamic-text-inverse-disabled disabled:rounded-none`,
      },
      {
        preset: 'link',
        size: ['sm', 'md', 'lg'],
        className: 'px-0',
      },
      {
        preset: 'link',
        size: 'sm',
        className: 'h-5',
      },
      {
        preset: 'link',
        size: 'md',
        className: 'h-5',
      },
      {
        preset: 'link',
        size: 'lg',
        className: 'h-6',
      },
    ],
    defaultVariants: {
      variant: 'primary',
      preset: 'filled',
      size: 'md',
    },
  },
);

export { buttonVariants };
