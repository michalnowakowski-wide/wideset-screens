import { Slot } from '@radix-ui/react-slot';
import React from 'react';
import { cn } from 'src/lib/utils';

import { ButtonContext } from './Button.context';
import { ButtonWithSubComponents } from './Button.types';
import { buttonVariants } from './Button.variants';
import { ButtonIcon } from './ButtonIcon';
import { ButtonTruncatedText } from './ButtonTruncatedText';

const Button = React.forwardRef(
  (
    {
      className,
      type = 'button' as const,
      preset,
      variant,
      size,
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <ButtonContext.Provider value={{ size, preset }}>
        <Comp
          className={cn(buttonVariants({ preset, size, variant }), className)}
          ref={ref}
          type={type}
          {...props}
        >
          {children}
        </Comp>
      </ButtonContext.Provider>
    );
  },
) as ButtonWithSubComponents;

Button.displayName = 'Button';
Button.variants = buttonVariants;
Button.Icon = ButtonIcon;
Button.TruncatedText = ButtonTruncatedText;

export { Button };
