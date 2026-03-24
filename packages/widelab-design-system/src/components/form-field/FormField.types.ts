import { VariantProps } from 'class-variance-authority';
import { ReactNode } from 'react';

import { FieldLabelProps } from '../field-label/FieldLabel.types';
import { formFieldVariants } from './FormField.variants';

export type FormFieldProps = VariantProps<typeof formFieldVariants> & {
  children: ReactNode;
  className?: string;
  WrapperComponent?: 'div' | 'fieldset';
  errorText?: string;
  helperText?: string;
  helperTextId?: string;
  label: ReactNode;
} & Omit<FieldLabelProps, 'children' | 'className' | 'description'>;
