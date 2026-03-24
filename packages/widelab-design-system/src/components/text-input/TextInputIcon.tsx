import { cn } from 'src/lib/utils';

import { useTextInputContext } from './TextInput.context';
import { TextInputIconProps } from './TextInput.types';

export const TextInputIcon = ({ Icon, className }: TextInputIconProps) => {
  const { size } = useTextInputContext();

  return (
    <Icon
      className={cn(
        {
          'size-8': size === 'sm',
          'size-9': size === 'md',
          'size-10': size === 'lg',
        },
        className,
      )}
    />
  );
};

TextInputIcon.displayName = 'TextInput.Icon';
