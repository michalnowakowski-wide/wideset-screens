import * as React from 'react';
import { cn } from 'src/lib/utils';

import { TextInputProps, textInputVariants } from './TextInput';

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> &
  Pick<TextInputProps, 'hasError'>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, hasError, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          textInputVariants({ disabled: props.disabled, hasError }),
          'h-auto px-3 py-2',
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';

export { Textarea };
