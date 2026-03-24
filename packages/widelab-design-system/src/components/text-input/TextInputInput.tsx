import { cn } from 'src/lib/utils';

import { useTextInputContext } from './TextInput.context';
import { TextInputInputProps } from './TextInput.types';
import { textInputInputVariants } from './TextInput.variants';

export const TextInputInput = ({
  className,
  value,
  defaultValue,
  onChange,
  ...restProps
}: TextInputInputProps) => {
  const { inputRef, disabled, size, hasClearButton, controlledInputProps } = useTextInputContext();

  const inputProps = controlledInputProps
    ? { ...restProps, ...controlledInputProps }
    : { ...restProps, value, defaultValue, onChange };

  return (
    <input
      ref={inputRef}
      type="text"
      data-disabled={disabled}
      disabled={disabled}
      {...inputProps}
      className={cn(textInputInputVariants({ size, hasClearButton }), className)}
    />
  );
};

TextInputInput.displayName = 'TextInput.Input';
