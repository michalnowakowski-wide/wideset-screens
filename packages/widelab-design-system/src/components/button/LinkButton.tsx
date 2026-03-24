import { Slot } from '@radix-ui/react-slot';
import React from 'react';

import { LinkButtonWithSubComponents } from './Button.types';
import { ButtonTruncatedText } from './ButtonTruncatedText';
import { linkButtonVariants } from './LinkButton.variants';

const LinkButton = React.forwardRef(
  ({ className, variant, size, asChild = false, children, disabled, ...props }, ref) => {
    const Comp = asChild ? Slot : 'a';

    return (
      <Comp
        className={linkButtonVariants({ size, variant, className })}
        ref={ref}
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        onClick={disabled ? (e) => e.preventDefault() : props.onClick}
        {...props}
      >
        {children}
      </Comp>
    );
  },
) as LinkButtonWithSubComponents;

LinkButton.displayName = 'LinkButton';
LinkButton.variants = linkButtonVariants;
LinkButton.TruncatedText = ButtonTruncatedText;

export { LinkButton };
