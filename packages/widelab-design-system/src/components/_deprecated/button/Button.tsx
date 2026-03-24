import { Slot } from '@radix-ui/react-slot';
import { type VariantProps } from 'class-variance-authority';
import React from 'react';
import { cn } from 'src/lib/utils';

import { ButtonIcon } from './ButtonIcon';
import { ButtonTruncatedText } from './ButtonTruncatedText';
import { buttonVariants } from './buttonVariants';

type ButtonContextValue = {
  size: VariantProps<typeof buttonVariants>['size'];
  preset: VariantProps<typeof buttonVariants>['preset'];
};

export const ButtonContext = React.createContext<ButtonContextValue>({} as ButtonContextValue);

export type ButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'preset'> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  };

type ButtonWithSubComponents = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ButtonProps> & React.RefAttributes<HTMLButtonElement>
> & {
  Icon: typeof ButtonIcon;
  TruncatedText: typeof ButtonTruncatedText;
  variants: typeof buttonVariants;
};

const Button = React.forwardRef(
  ({ className, preset, variant, size, asChild = false, children, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';

    return (
      <ButtonContext.Provider value={{ size, preset }}>
        <Comp
          className={cn(buttonVariants({ preset, size, variant, className }))}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      </ButtonContext.Provider>
    );
  },
) as ButtonWithSubComponents;

Button.displayName = 'Button';
Button.Icon = ButtonIcon;
Button.TruncatedText = ButtonTruncatedText;
Button.variants = buttonVariants;

export { Button };
