import { FormField } from '../form-field/FormField';
import { FormFieldProps } from '../form-field/FormField.types';
import { Textarea, TextareaProps } from './Textarea';
import { useTextField } from './useTextField';

type TextareaFieldProps = TextareaProps &
  Omit<FormFieldProps, 'children' | 'aside' | 'htmlFor' | 'helperTextId'> & {
    charactersLimit?: number;
  };

export const TextareaField = ({
  label,
  className,
  helperText,
  errorText,
  charactersLimit,
  ...textareaProps
}: TextareaFieldProps) => {
  const { onChange, charactersCount, id, helperTextId } = useTextField({
    ...textareaProps,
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
    required: textareaProps.required,
  };

  const hasError = !!errorText;

  return (
    <FormField {...formFieldProps}>
      <Textarea
        hasError={hasError}
        {...textareaProps}
        onChange={onChange}
        maxLength={charactersLimit}
        id={id}
        aria-describedby={helperTextId}
      />
    </FormField>
  );
};
