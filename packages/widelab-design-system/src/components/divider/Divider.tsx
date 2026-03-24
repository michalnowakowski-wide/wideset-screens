import { cn } from 'src/lib/utils';

import { DividerProps } from './Divider.types';
import { dividerLineVariants, dividerTextVariants } from './Divider.variants';

export const Divider = ({
  className,
  text,
  style,
  emphasis,
  textAlign = 'center',
  weight,
  ...props
}: DividerProps) => {
  if (!text) {
    return (
      <div className={cn('flex w-full items-center', className)} role="separator" {...props}>
        <div className={dividerLineVariants({ style, emphasis, weight })} />
      </div>
    );
  }

  return (
    <div
      className={cn('flex h-9 w-full items-center gap-7', className)}
      role="separator"
      {...props}
    >
      {['right', 'center'].includes(textAlign) && (
        <div className={dividerLineVariants({ style, emphasis, weight })} />
      )}
      <span className={cn(dividerTextVariants({ textAlign }))}>{text}</span>
      {['left', 'center'].includes(textAlign) && (
        <div className={dividerLineVariants({ style, emphasis, weight })} />
      )}
    </div>
  );
};
