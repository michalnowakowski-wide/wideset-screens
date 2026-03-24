import { LabelHTMLAttributes, ReactNode } from 'react';

export type FieldLabelProps = LabelHTMLAttributes<HTMLLabelElement> & {
  children?: ReactNode;
  required?: boolean;
  suffix?: string;
  tooltip?: ReactNode;
  aside?: ReactNode;
  description?: ReactNode;
};
