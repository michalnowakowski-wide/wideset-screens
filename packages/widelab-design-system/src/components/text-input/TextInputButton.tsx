import { cn } from 'src/lib/utils';

import { Button } from '../button/Button';
import { useTextInputContext } from './TextInput.context';
import { TextInputButtonProps } from './TextInput.types';

export const TextInputButton = ({ onClick, className, ...props }: TextInputButtonProps) => {
  const { size } = useTextInputContext();

  return (
    <Button
      preset="ghost"
      variant="secondary"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      className={cn(size === 'sm' ? '-mx-4' : '-mx-6', className)}
      {...props}
      size={size}
    />
  );
};

TextInputButton.displayName = 'TextInput.Button';
