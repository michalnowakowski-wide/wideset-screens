import { Slot } from '@radix-ui/react-slot';
import React from 'react';
import { cn } from 'src/lib/utils';

import { Button } from './Button';
import { ButtonContext } from './Button.context';
import { IconButtonWithSubComponents } from './Button.types';
import { ButtonIcon } from './ButtonIcon';
import { iconButtonVariants } from './IconButton.variants';

const IconButton = React.forwardRef(
  (
    {
      className,
      iconClassName,
      type = 'button' as const,
      preset,
      variant,
      size,
      asChild = false,
      icon: Icon,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <ButtonContext.Provider value={{ size, preset }}>
        <Comp
          className={cn(iconButtonVariants({ preset, size, variant }), className)}
          ref={ref}
          type={type}
          {...props}
        >
          <Button.Icon Icon={Icon} className={iconClassName} />
        </Comp>
      </ButtonContext.Provider>
    );
  },
) as IconButtonWithSubComponents;

IconButton.displayName = 'IconButton';
IconButton.variants = iconButtonVariants;
IconButton.Icon = ButtonIcon;

export { IconButton };
