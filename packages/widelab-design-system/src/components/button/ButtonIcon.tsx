import { Slot } from '@radix-ui/react-slot';
import { cn } from 'src/lib/utils';

import { useButtonContext } from './Button.context';
import { ButtonIconProps } from './Button.types';
import { buttonIconVariants } from './ButtonIcon.variants';

const ButtonIcon = ({ Icon, className }: ButtonIconProps) => {
  const { size } = useButtonContext();

  return (
    <Slot
      className={cn(
        buttonIconVariants({
          size,
        }),
        className,
      )}
    >
      <Icon />
    </Slot>
  );
};

ButtonIcon.displayName = 'Button.Icon';
ButtonIcon.variants = buttonIconVariants;

export { ButtonIcon };
