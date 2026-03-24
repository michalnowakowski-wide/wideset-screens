import { FormField } from '../form-field/FormField';
import { FormFieldProps } from '../form-field/FormField.types';
import { TextInput, TextInputProps } from './TextInput';
import { useTextField } from './useTextField';

type TextFieldProps = TextInputProps &
  Omit<FormFieldProps, 'children' | 'aside' | 'htmlFor' | 'helperTextId'> & {
    charactersLimit?: number;
  };

export const TextField = ({
  label,
  className,
  helperText,
  errorText,
  charactersLimit,
  ...textInputProps
}: TextFieldProps) => {
  const { onChange, charactersCount, id, helperTextId } = useTextField({
    ...textInputProps,
    charactersLimit,
  });

  const formFieldProps = {
    label,
    className,
    helperText,
    errorText,
    aside: charactersLimit === undefined ? undefined : `${charactersCount}/${charactersLimit}`,
    htmlFor: id,
    helperTextId,
    required: textInputProps.required,
  };

  const hasError = !!errorText;

  return (
    <FormField {...formFieldProps}>
      <TextInput
        hasError={hasError}
        {...textInputProps}
        onChange={onChange}
        maxLength={charactersLimit}
        id={id}
        aria-describedby={helperTextId}
      />
    </FormField>
  );
};
