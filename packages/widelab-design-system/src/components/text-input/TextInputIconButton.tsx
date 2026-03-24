import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import { useTextInputContext } from './TextInput.context';
import { TextInputIconButtonProps } from './TextInput.types';

export const TextInputIconButton = ({ onClick, className, ...props }: TextInputIconButtonProps) => {
  const { size } = useTextInputContext();

  return (
    <IconButton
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

TextInputIconButton.displayName = 'TextInput.IconButton';
