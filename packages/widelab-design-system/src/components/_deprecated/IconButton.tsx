import { cva } from 'class-variance-authority';
import React from 'react';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './button/Button';

const variants = cva('shrink-0', {
  variants: {
    size: {
      sm: 'h-6 w-6',
      md: 'h-8 w-8',
      lg: 'h-10 w-10',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

export type IconButtonProps = Pick<ButtonProps, 'disabled' | 'className'> &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'preset'> & {
    Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    size?: ButtonProps['size'];
    preset?: ButtonProps['preset'];
    variant?: ButtonProps['variant'];
    asDiv?: boolean;
  };

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ Icon, size, preset = 'filled', variant = 'primary', className, asDiv, ...props }, ref) => {
    const btn = <Button.Icon Icon={Icon} />;
    return (
      <Button
        size={size}
        preset={preset}
        variant={variant}
        className={cn(variants({ size }), className)}
        asChild={asDiv}
        ref={ref}
        {...props}
      >
        {asDiv ? <div className="pointer-events-none">{btn}</div> : <>{btn}</>}
      </Button>
    );
  },
);
IconButton.displayName = 'IconButton';

export { IconButton };
