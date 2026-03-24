import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const buttonClassNames =
  'w-fit transition-colors transition-border duration-75 box-content relative inline-flex cursor-pointer items-center justify-center focus-visible:wds-focus-visible focus-visible:select-none disabled:pointer-events-none disabled:cursor-default';

export const sharedButtonVariants = {
  variant: {
    primary: '',
    secondary: '',
    danger: '',
    success: '',
    inverse: '',
  },
  preset: {
    filled: '',
    border: 'border',
    ghost: '',
  },
};

export const buttonSizeVariants = {
  xs: 'typography-caption-strong-md py-3 gap-4 rounded-control-md px-4',
  sm: 'typography-label-strong-sm py-4 gap-6 rounded-control-lg px-6',
  md: 'typography-label-strong-sm py-6 gap-7 rounded-control-lg px-7',
  lg: 'typography-label-strong-md py-7 gap-9 rounded-control-xl px-9',
};

type SharedVariantKeys = {
  variant: keyof typeof sharedButtonVariants.variant;
  preset: keyof typeof sharedButtonVariants.preset;
};

export const sharedButtonCompoundVariants = [
  {
    variant: 'primary',
    preset: 'filled',
    className: cn(
      'bg-dynamic-primary-default text-dynamic-on-primary-default outline-dynamic-primary-default',
      'hover:bg-dynamic-primary-hover',
      'active:bg-dynamic-primary-pressed',
      'disabled:bg-dynamic-primary-disabled disabled:text-dynamic-on-primary-disabled',
    ),
  },
  {
    variant: 'secondary',
    preset: 'filled',
    className: cn(
      'bg-dynamic-secondary-default text-dynamic-on-secondary-default outline-dynamic-primary-default',
      'hover:bg-dynamic-secondary-hover',
      'active:bg-dynamic-secondary-pressed',
      'disabled:bg-dynamic-secondary-disabled disabled:text-dynamic-on-secondary-disabled',
    ),
  },
  {
    variant: 'danger',
    preset: 'filled',
    className: cn(
      'bg-dynamic-danger-default text-dynamic-on-danger-default outline-dynamic-danger-default',
      'hover:bg-dynamic-danger-hover',
      'active:bg-dynamic-danger-pressed',
      'disabled:bg-dynamic-danger-disabled disabled:text-dynamic-on-danger-disabled',
    ),
  },
  {
    variant: 'success',
    preset: 'filled',
    className: cn(
      'bg-dynamic-success-default text-dynamic-on-success-default outline-dynamic-success-default',
      'hover:bg-dynamic-success-hover',
      'active:bg-dynamic-success-pressed',
      'disabled:bg-dynamic-success-disabled disabled:text-dynamic-on-success-disabled',
    ),
  },
  {
    variant: 'inverse',
    preset: 'filled',
    className: cn(
      'bg-dynamic-inverse-default text-dynamic-on-inverse-default outline-dynamic-primary-default',
      'hover:bg-dynamic-inverse-hover',
      'active:bg-dynamic-inverse-pressed',
      'disabled:bg-dynamic-inverse-disabled disabled:text-dynamic-on-inverse-disabled',
    ),
  },
  {
    variant: 'primary',
    preset: 'border',
    className: cn(
      'border-dynamic-primary-default bg-static-highlight-subtle text-dynamic-primary-default outline-dynamic-primary-default',
      'hover:border-dynamic-primary-hover hover:text-dynamic-primary-hover',
      'active:border-dynamic-primary-pressed active:text-dynamic-primary-pressed',
      'disabled:border-dynamic-primary-disabled disabled:text-dynamic-primary-disabled',
    ),
  },
  {
    variant: 'secondary',
    preset: 'border',
    className: cn(
      'border-dynamic-secondary-default bg-static-highlight-subtle text-dynamic-secondary-default outline-dynamic-primary-default',
      'hover:border-dynamic-secondary-hover hover:text-dynamic-secondary-hover',
      'active:border-dynamic-secondary-pressed active:text-dynamic-secondary-pressed',
      'disabled:border-dynamic-secondary-disabled disabled:text-dynamic-secondary-disabled',
    ),
  },
  {
    variant: 'danger',
    preset: 'border',
    className: cn(
      'border-dynamic-danger-default bg-static-highlight-subtle text-dynamic-danger-default outline-dynamic-danger-default',
      'hover:border-dynamic-danger-hover hover:text-dynamic-danger-hover',
      'active:border-dynamic-danger-pressed active:text-dynamic-danger-pressed',
      'disabled:border-dynamic-danger-disabled disabled:text-dynamic-danger-disabled',
    ),
  },
  {
    variant: 'success',
    preset: 'border',
    className: cn(
      'border-dynamic-success-default bg-static-highlight-subtle text-dynamic-success-default outline-dynamic-success-default',
      'hover:border-dynamic-success-hover hover:text-dynamic-success-hover',
      'active:border-dynamic-success-pressed active:text-dynamic-success-pressed',
      'disabled:border-dynamic-success-disabled disabled:text-dynamic-success-disabled',
    ),
  },
  {
    variant: 'inverse',
    preset: 'border',
    className: cn(
      'border-dynamic-inverse-default text-dynamic-inverse-default outline-dynamic-primary-default',
      'focus:not-active:bg-static-fill-highlight-subtle',
      'hover:border-dynamic-inverse-hover hover:text-dynamic-inverse-hover',
      'active:border-dynamic-inverse-pressed active:text-dynamic-inverse-pressed',
      'disabled:border-dynamic-inverse-disabled disabled:text-dynamic-inverse-disabled',
    ),
  },
  {
    variant: 'primary',
    preset: 'ghost',
    className: cn(
      'bg-dynamic-primary-alpha-default text-dynamic-primary-default outline-dynamic-primary-default',
      'hover:bg-dynamic-primary-alpha-hover hover:text-dynamic-primary-hover',
      'active:bg-dynamic-primary-alpha-pressed active:text-dynamic-primary-pressed',
      'disabled:text-dynamic-primary-disabled disabled:bg-none',
    ),
  },
  {
    variant: 'secondary',
    preset: 'ghost',
    className: cn(
      'bg-dynamic-secondary-alpha-default text-dynamic-secondary-default outline-dynamic-primary-default',
      'hover:bg-dynamic-secondary-alpha-hover hover:text-dynamic-secondary-hover',
      'active:bg-dynamic-secondary-alpha-pressed active:text-dynamic-secondary-pressed',
      'disabled:text-dynamic-secondary-disabled disabled:bg-none',
    ),
  },
  {
    variant: 'danger',
    preset: 'ghost',
    className: cn(
      'bg-dynamic-danger-alpha-default text-dynamic-danger-default outline-dynamic-danger-default',
      'hover:bg-dynamic-danger-alpha-hover hover:text-dynamic-danger-hover',
      'active:bg-dynamic-danger-alpha-pressed active:text-dynamic-danger-pressed',
      'disabled:text-dynamic-danger-disabled disabled:bg-none',
    ),
  },
  {
    variant: 'success',
    preset: 'ghost',
    className: cn(
      'bg-dynamic-success-alpha-default text-dynamic-success-default outline-dynamic-success-default',
      'hover:bg-dynamic-success-alpha-hover hover:text-dynamic-success-hover',
      'active:bg-dynamic-success-alpha-pressed active:text-dynamic-success-pressed',
      'disabled:text-dynamic-success-disabled disabled:bg-none',
    ),
  },
  {
    variant: 'inverse',
    preset: 'ghost',
    className: cn(
      'bg-dynamic-inverse-alpha-default text-dynamic-inverse-default outline-dynamic-primary-default',
      'hover:bg-dynamic-inverse-alpha-hover hover:text-dynamic-inverse-hover',
      'active:bg-dynamic-inverse-alpha-pressed active:text-dynamic-inverse-pressed',
      'disabled:text-dynamic-inverse-disabled disabled:bg-none',
    ),
  },
] satisfies Array<SharedVariantKeys & { className: string }>;

export const sharedButtonDefaultVariants = {
  variant: 'primary',
  preset: 'filled',
  size: 'md',
} as const;

export const buttonVariants = cva(buttonClassNames, {
  variants: {
    ...sharedButtonVariants,
    size: buttonSizeVariants,
  },
  compoundVariants: sharedButtonCompoundVariants,
  defaultVariants: sharedButtonDefaultVariants,
});
