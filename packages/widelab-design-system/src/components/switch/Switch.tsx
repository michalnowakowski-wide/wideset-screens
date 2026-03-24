import * as Label from '@radix-ui/react-label';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import React from 'react';
import { cn } from 'src/lib/utils';

import { SwitchContext } from './Switch.context';
import { SwitchProps, SwitchWithVariants } from './Switch.types';
import { switchThumbVariants, switchVariants } from './Switch.variants';
import { SwitchLabel } from './SwitchLabel';

const Switch = React.forwardRef<React.ComponentRef<typeof SwitchPrimitive.Root>, SwitchProps>(
  (
    { id, label, labelPosition = 'right', size = 'lg', className, disabled, children, ...props },
    ref,
  ) => {
    const fallbackId = React.useId();
    const switchId = id || fallbackId;

    return (
      <SwitchContext.Provider value={{ disabled, id: switchId }}>
        <div
          className={cn(
            'fit-content flex items-center gap-7',
            {
              'flex-row-reverse': labelPosition === 'left',
            },
            className,
          )}
        >
          <SwitchPrimitive.Root
            ref={ref}
            className={cn(switchVariants({ size }))}
            id={switchId}
            disabled={disabled}
            {...props}
          >
            <SwitchPrimitive.Thumb className={switchThumbVariants({ size })} />
          </SwitchPrimitive.Root>
          {label ? (
            <Label.Root
              htmlFor={switchId}
              className={cn(
                'typography-label-sm text-dynamic-secondary-default',
                disabled && 'text-dynamic-secondary-disabled pointer-events-none',
              )}
            >
              {label}
            </Label.Root>
          ) : (
            Boolean(children) && <div className="flex flex-col gap-3">{children}</div>
          )}
        </div>
      </SwitchContext.Provider>
    );
  },
) as SwitchWithVariants;

Switch.displayName = 'Switch';
Switch.variants = switchVariants;
Switch.Label = SwitchLabel;

export { Switch, SwitchLabel };
