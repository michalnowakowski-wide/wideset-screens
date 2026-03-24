import { type VariantProps } from 'class-variance-authority';
import React from 'react';
import { cn } from 'src/lib/utils';

import { useTextInputContext } from './TextInput.context';
import { textInputInfoVariants } from './TextInput.variants';

export type TextInputInfoProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof textInputInfoVariants> & {
    position: 'prefix' | 'suffix';
  };

export const TextInputInfo = ({
  className,
  children,
  inner,
  position,
  ...props
}: TextInputInfoProps) => {
  const { inputRef, size, disabled } = useTextInputContext();

  const handleClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      {...props}
      role="none"
      onClick={handleClick}
      data-disabled={disabled}
      className={cn(textInputInfoVariants({ size, position, inner }), className)}
    >
      {children}
    </div>
  );
};

TextInputInfo.displayName = 'TextInput.Info';
