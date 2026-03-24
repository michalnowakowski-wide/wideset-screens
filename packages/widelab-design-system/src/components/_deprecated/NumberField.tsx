import { FormField } from '../form-field/FormField';
import { FormFieldProps } from '../form-field/FormField.types';
import { NumberInput, NumberInputProps } from './NumberInput';

type NumberFieldProps = NumberInputProps & Omit<FormFieldProps, 'children'>;

export const NumberField = ({
  label,
  className,
  helperText,
  errorText,
  aside,
  htmlFor,
  ...numberInputProps
}: NumberFieldProps) => {
  const formFieldProps = {
    label,
    className,
    helperText,
    errorText,
    aside,
    htmlFor,
    required: numberInputProps.required,
  };

  const hasError = !!errorText;

  return (
    <FormField {...formFieldProps}>
      <NumberInput hasError={hasError} {...numberInputProps} />
    </FormField>
  );
};
