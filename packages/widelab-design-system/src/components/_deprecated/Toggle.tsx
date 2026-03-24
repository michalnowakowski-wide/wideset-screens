import * as TogglePrimitive from '@radix-ui/react-toggle';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from 'src/lib/utils';

const toggleVariants = cva(
  cn(
    'rounded-lg',
    'grow',
    'typography-label-strong-sm',
    'outline-offset-2 outline-black',
    'focus-visible:outline-2',
    'bg-dynamic-background-secondary-opacity-empty-default',
    'text-dynamic-background-secondary-default',
    'hover:bg-dynamic-background-secondary-opacity-empty-hover',
    'active:bg-dynamic-background-secondary-opacity-empty-pressed',
    'disabled:text-dynamic-background-secondary-disabled',
    'data-[state=on]:bg-dynamic-background-inverse-default',
    'data-[state=on]:shadow-md',
    'transition-colors',
  ),
  {
    variants: {
      size: {
        sm: 'h-7 px-3 py-1',
        md: 'h-8 px-4 py-1.5',
      },
      icon: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      {
        size: 'sm',
        icon: true,
        className: 'w-7 p-1.5',
      },
      {
        size: 'md',
        icon: true,
        className: 'w-8 p-2',
      },
    ],
    defaultVariants: {
      size: 'md',
    },
  },
);

export type ToggleProps = React.ComponentPropsWithoutRef<typeof TogglePrimitive.Root> &
  Omit<VariantProps<typeof toggleVariants>, 'icon'> & {
    Icon?: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  };

const Toggle = React.forwardRef<React.ComponentRef<typeof TogglePrimitive.Root>, ToggleProps>(
  ({ className, size, Icon, children, ...props }, ref) => (
    <TogglePrimitive.Root
      ref={ref}
      className={cn(toggleVariants({ size, icon: !!Icon }), className)}
      {...props}
    >
      {Icon ? <Icon className="size-4" /> : children}
    </TogglePrimitive.Root>
  ),
);

Toggle.displayName = TogglePrimitive.Root.displayName;

export { Toggle, toggleVariants };
