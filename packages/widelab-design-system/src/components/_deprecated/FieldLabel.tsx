import { ReactNode } from 'react';
import { IconInfo } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './button/Button';

type FieldLabelLinkProps = ButtonProps;

const FieldLabelLink = ({ className, ...props }: FieldLabelLinkProps) => (
  <Button {...props} preset="link" variant="primary" size="sm" className={cn('ml-2', className)} />
);

export type FieldLabelProps = {
  children?: ReactNode;
  required?: boolean;
  optional?: boolean;
  tooltip?: string;
  link?: ReactNode;
  charactersLimit?: number;
  charactersCount?: number;
  fieldId?: string;
  Component?: 'label' | 'legend';
  topRightText?: string;
};

export const FieldLabel = ({
  children,
  required,
  optional,
  tooltip,
  link,
  topRightText,
  fieldId,
  Component = 'label',
}: FieldLabelProps) =>
  children ? (
    <div className="flex items-center">
      <Component
        className="text-static-text-strong typography-label-strong-sm flex items-center"
        htmlFor={fieldId}
      >
        {children}
        {required && (
          <span className="text-sentiment-text-negative typography-label-sm ml-1">*</span>
        )}
        {optional && (
          <span className="text-static-text-subtle typography-label-sm ml-2">Optional</span>
        )}
      </Component>
      {/* TODO: revisit when tooltip component is ready */}
      {tooltip && <IconInfo className="text-static-text-subtle ml-2 h-4 w-4" />}
      {(link || topRightText) && (
        <div className="ml-auto flex items-center gap-2">
          {link}
          {topRightText && (
            <div className="text-static-text-subtle typography-label-sm">{topRightText}</div>
          )}
        </div>
      )}
    </div>
  ) : null;

FieldLabel.Link = FieldLabelLink;
