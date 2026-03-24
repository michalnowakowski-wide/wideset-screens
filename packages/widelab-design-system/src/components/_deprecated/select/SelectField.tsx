import { FormField } from '../../form-field/FormField';
import { FormFieldProps } from '../../form-field/FormField.types';
import { Select, SelectProps } from './Select';

export type SelectFieldProps<T extends Record<string, unknown>> = SelectProps<T> &
  Omit<FormFieldProps, 'children'> & {
    options?: {
      label: string;
      description?: string;
    }[];
  };

export const SelectField = <T extends Record<string, unknown>>({
  label,
  className,
  helperText,
  errorText,
  aside,
  htmlFor,
  ...selectProps
}: SelectFieldProps<T>) => {
  const formFieldProps = {
    label,
    className,
    helperText,
    errorText,
    aside,
    htmlFor,
    required: selectProps.required,
  };

  return (
    <FormField {...formFieldProps}>
      <Select {...selectProps} hasError={!!errorText} />
    </FormField>
  );
};
