import * as React from 'react';
import { cn } from 'src/lib/utils';

import { FieldLabel } from '../field-label/FieldLabel';
import { HelperText } from '../helper-text/HelperText';
import { FormFieldProps } from './FormField.types';
import {
  formFieldContentVariants,
  formFieldLabelVariants,
  formFieldVariants,
} from './FormField.variants';

export const FormField = React.forwardRef<HTMLDivElement | HTMLFieldSetElement, FormFieldProps>(
  (
    {
      children,
      variant = 'vertical',
      className,
      WrapperComponent = 'div',
      errorText,
      helperText,
      helperTextId,
      label,
      ...props
    },
    ref,
  ) => {
    const helperTextComponent =
      errorText || helperText ? (
        <HelperText
          state={errorText ? 'error' : 'default'}
          showIcon={!!errorText}
          id={helperTextId}
        >
          {errorText || helperText}
        </HelperText>
      ) : null;

    const content = (
      <>
        <div className={formFieldLabelVariants({ variant })}>
          <FieldLabel {...props}>{label}</FieldLabel>
          {variant === 'horizontal' && helperTextComponent}
        </div>
        <div className={formFieldContentVariants({ variant })}>
          {children}
          {variant === 'vertical' && helperTextComponent}
        </div>
      </>
    );
    const combinedClassName = cn(formFieldVariants({ variant }), className);

    if (WrapperComponent === 'fieldset') {
      return (
        <fieldset ref={ref as React.Ref<HTMLFieldSetElement>} className={combinedClassName}>
          {content}
        </fieldset>
      );
    }

    return (
      <div ref={ref as React.Ref<HTMLDivElement>} className={combinedClassName}>
        {content}
      </div>
    );
  },
);

FormField.displayName = 'FormField';
