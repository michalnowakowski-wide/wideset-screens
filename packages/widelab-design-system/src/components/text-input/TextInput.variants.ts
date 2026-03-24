import { cva } from 'class-variance-authority';
import { cn } from 'src/lib/utils';

export const textInputVariants = cva(
  cn(
    'text-static-text-primary shadow-forms-base relative flex w-full max-w-full items-center overflow-hidden',
    'data-[disabled=true]:text-static-subtle',
  ),
  {
    variants: {
      preset: {
        border: cn(
          'bg-static-highlight-base border-dynamic-secondary-default border',
          'data-[disabled=true]:border-dynamic-secondary-disabled data-[disabled=true]:bg-static-alpha-subtle',
          'data-[disabled=true]:hover:not-focus-within:border-dynamic-secondary-disabled',
          'data-[disabled=true]:active:border-dynamic-secondary-disabled',
          'data-[disabled=true]:focus-within:not-active:border-dynamic-secondary-disabled',
        ),
        ghost: cn('border border-transparent bg-transparent', ''),
      },
      variant: {
        primary: cn(
          'hover:not-focus-within:not-data-[disabled=true]:border-dynamic-secondary-hover',
          'active:not-data-[disabled=true]:border-dynamic-secondary-pressed',
          'focus-within:not-active:border-dynamic-primary-strong-default focus-within:not-active:shadow-forms-active',
        ),
        danger: cn(
          'hover:not-focus-within:not-data-[disabled=true]:border-dynamic-danger-strong-hover',
          'active:not-data-[disabled=true]:border-dynamic-danger-strong-pressed',
          'focus-within:not-active:border-dynamic-danger-strong-default focus-within:not-active:shadow-forms-active-danger',
        ),
      },
      size: {
        sm: 'typography-label-sm h-forms-sm rounded-control-lg',
        md: 'typography-label-sm h-forms-md rounded-control-lg',
        lg: 'typography-label-md h-forms-lg rounded-control-xl',
      },
    },
    compoundVariants: [
      {
        preset: 'border',
        variant: 'danger',
        className: 'border-dynamic-danger-strong-default',
      },
      {
        preset: 'ghost',
        variant: 'danger',
        className: 'not-data-[disabled=true]:border-dynamic-danger-strong-default',
      },
    ],
    defaultVariants: {
      preset: 'border',
      variant: 'primary',
      size: 'md',
    },
  },
);

export const textInputInfoVariants = cva(
  cn(
    'text-static-subtle border-static-base flex h-full shrink-0 items-center justify-center',
    'data-[disabled=true]:border-static-base data-[disabled=true]:opacity-50',
  ),
  {
    variants: {
      size: {
        sm: '',
        md: '',
        lg: '',
      },
      position: {
        prefix: '',
        suffix: '',
      },
      inner: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        position: 'prefix',
        inner: false,
        className: 'border-r',
      },
      {
        position: 'suffix',
        inner: false,
        className: 'border-l',
      },
      {
        size: 'sm',
        inner: false,
        className: 'px-5',
      },
      {
        size: 'md',
        inner: false,
        className: 'px-7',
      },
      {
        size: 'lg',
        inner: false,
        className: 'px-7',
      },
      {
        size: 'sm',
        position: 'prefix',
        inner: true,
        className: 'pl-5',
      },
      {
        size: 'md',
        position: 'prefix',
        inner: true,
        className: 'pl-7',
      },
      {
        size: 'lg',
        position: 'prefix',
        inner: true,
        className: 'pl-7',
      },
      {
        size: 'sm',
        position: 'suffix',
        inner: true,
        className: 'pr-5',
      },
      {
        size: 'md',
        position: 'suffix',
        inner: true,
        className: 'pr-7',
      },
      {
        size: 'lg',
        position: 'suffix',
        inner: true,
        className: 'pr-7',
      },
    ],
    defaultVariants: {
      size: 'md',
      position: 'prefix',
      inner: false,
    },
  },
);

export const textInputClearButtonVariants = cva(
  'absolute top-1/2 -translate-y-1/2 rounded-full p-0',
  {
    variants: {
      size: {
        sm: 'right-5 size-11',
        md: 'right-7 size-13',
        lg: 'right-7 size-14',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

export const textInputClearButtonIconVariants = cva('w-auto p-0', {
  variants: {
    size: {
      sm: 'size-9',
      md: 'size-9',
      lg: 'size-11',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export const textInputInputVariants = cva(
  cn(
    'placeholder:text-static-subtle h-full w-full appearance-none bg-transparent text-inherit outline-hidden',
    'data-[disabled=true]:opacity-75 data-[disabled=true]:placeholder-shown:opacity-50',
  ),
  {
    variants: {
      size: {
        sm: 'px-7',
        md: 'px-9',
        lg: 'px-9',
      },
      hasClearButton: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { size: 'sm', hasClearButton: true, className: 'pr-11' },
      { size: 'md', hasClearButton: true, className: 'pr-13' },
      { size: 'lg', hasClearButton: true, className: 'pr-14' },
    ],
    defaultVariants: {
      hasClearButton: false,
    },
  },
);
