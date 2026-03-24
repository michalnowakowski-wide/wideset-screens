import * as Label from '@radix-ui/react-label';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { RadioContext } from './Radio.context';
import { RadioProps, RadioWithVariants } from './Radio.types';
import { radioIndicatorVariants, radioVariants } from './Radio.variants';
import { RadioDescription } from './RadioDescription';
import { RadioGroup } from './RadioGroup';
import { RadioLabel } from './RadioLabel';

const Radio = React.forwardRef<React.ComponentRef<typeof RadioGroupPrimitive.Item>, RadioProps>(
  (
    {
      className,
      size = 'lg',
      variant = 'primary',
      id,
      label,
      description,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const fallbackId = React.useId();
    const radioId = id || fallbackId;

    const radioElement = (
      <RadioGroupPrimitive.Item
        ref={ref}
        id={radioId}
        className={cn(radioVariants({ size, variant }), className)}
        disabled={disabled}
        {...props}
      >
        <RadioGroupPrimitive.Indicator className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className={radioIndicatorVariants({ size, variant })} />
        </RadioGroupPrimitive.Indicator>
      </RadioGroupPrimitive.Item>
    );

    return (
      <RadioContext.Provider value={{ disabled, id: radioId }}>
        <div className={cn('flex w-fit gap-7')}>
          {radioElement}
          {label ? (
            <Label.Root
              htmlFor={radioId}
              className={cn(
                'typography-label-sm text-static-base flex cursor-pointer flex-col gap-3',
                disabled && 'text-static-subtle pointer-events-none',
              )}
            >
              {label}
              {description && (
                <div className="text-static-subtle typography-body-sm">{description}</div>
              )}
            </Label.Root>
          ) : (
            Boolean(children) && <div className="flex flex-col gap-3">{children}</div>
          )}
        </div>
      </RadioContext.Provider>
    );
  },
) as RadioWithVariants;

Radio.displayName = 'Radio';
Radio.variants = radioVariants;
Radio.Group = RadioGroup;
Radio.Label = RadioLabel;
Radio.Description = RadioDescription;

export { Radio, RadioDescription, RadioGroup, RadioLabel };
