import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { ChipContext } from './Chip.context';
import { ChipProps, ChipWithSubComponents } from './Chip.types';
import { chipVariants } from './Chip.variants';
import { ChipIcon } from './ChipIcon';

const Chip = forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      className,
      size = 'md',
      variant = 'primary',
      preset = 'filled',
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <ChipContext.Provider value={{ size, variant, preset }}>
        <div
          className={cn(chipVariants({ size, variant, preset }), className)}
          ref={ref}
          tabIndex={disabled ? -1 : 0}
          data-disabled={disabled || undefined}
          aria-disabled={disabled || undefined}
          role="button"
          {...props}
        >
          {children}
        </div>
      </ChipContext.Provider>
    );
  },
) as ChipWithSubComponents;

Chip.displayName = 'Chip';
Chip.Icon = ChipIcon;

export { Chip };
