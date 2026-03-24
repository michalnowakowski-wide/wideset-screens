import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { ComponentType, SVGProps, useContext } from 'react';
import { cn } from 'src/lib/utils';

import { ButtonContext } from './Button';

const variants = cva('shrink-0', {
  variants: {
    size: {
      sm: 'h-3.5 w-3.5',
      md: 'h-4 w-4',
      lg: 'h-5 w-5',
    },
  },
  defaultVariants: {
    size: 'md',
  },
});

type ButtonIconProps = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const ButtonIcon = ({ Icon }: ButtonIconProps) => {
  const { size, preset } = useContext(ButtonContext);
  return (
    <div className={cn({ '-mx-1': preset !== 'link' })}>
      <Slot
        className={variants({
          size: preset === 'link' ? 'md' : size,
        })}
      >
        <Icon />
      </Slot>
    </div>
  );
};

ButtonIcon.variants = variants;

export { ButtonIcon };
