import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { cva, VariantProps } from 'class-variance-authority';
import React from 'react';
import { cn } from 'src/lib/utils';

import { ToggleProps, toggleVariants } from './Toggle';

const ToggleGroupContext = React.createContext<
  VariantProps<typeof toggleVariants> &
    Pick<VariantProps<typeof segmentedControlVariants>, 'fullWidth'>
>({
  size: 'md',
  fullWidth: false,
});

const SegmentedControlItem = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ToggleGroupPrimitive.Item> &
    Omit<VariantProps<typeof toggleVariants>, 'icon'> & {
      Icon?: ToggleProps['Icon'];
    }
>(({ className, children, size, Icon, ...props }, ref) => {
  const context = React.useContext(ToggleGroupContext);

  return (
    <ToggleGroupPrimitive.Item
      ref={ref}
      className={cn(
        toggleVariants({
          icon: !!Icon,
          size: context.size || size,
        }),
        context.fullWidth && 'w-full grow',
        className,
      )}
      {...props}
    >
      {Icon ? <Icon className="mx-auto size-4" /> : children}
    </ToggleGroupPrimitive.Item>
  );
});
SegmentedControlItem.displayName = ToggleGroupPrimitive.Item.displayName;

const segmentedControlVariants = cva(
  cn('rounded-control-large bg-dynamic-background-secondary-opacity-default p-0.5'),
  {
    variants: {
      fullWidth: {
        true: 'flex w-full',
        false: 'inline-block',
      },
    },
    defaultVariants: {
      fullWidth: false,
    },
  },
);

export type SegmentedControlProps = React.ComponentPropsWithoutRef<
  typeof ToggleGroupPrimitive.Root
> &
  VariantProps<typeof toggleVariants> &
  VariantProps<typeof segmentedControlVariants>;

const SegmentedControlRoot = React.forwardRef<
  React.ComponentRef<typeof ToggleGroupPrimitive.Root>,
  SegmentedControlProps
>(({ className, size, children, fullWidth, ...props }, ref) => (
  <ToggleGroupPrimitive.Root
    ref={ref}
    className={cn(segmentedControlVariants({ fullWidth }), className)}
    {...props}
  >
    <ToggleGroupContext.Provider value={{ size, fullWidth }}>
      {children}
    </ToggleGroupContext.Provider>
  </ToggleGroupPrimitive.Root>
));
SegmentedControlRoot.displayName = ToggleGroupPrimitive.Root.displayName;

const SegmentedControl: typeof SegmentedControlRoot & {
  Item: typeof SegmentedControlItem;
} = SegmentedControlRoot as any; // eslint-disable-line

SegmentedControl.Item = SegmentedControlItem;

export { SegmentedControl };
