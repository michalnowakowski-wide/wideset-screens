import React from 'react';
import { IconCalendar } from 'src/icons';
import { cn } from 'src/lib/utils';

import { TextInput } from '../text-input/TextInput';
import { DatePickerCommonProps } from './DatePicker';

export type DatePickerTriggerProps = DatePickerCommonProps & {
  value?: string;
};

const DatePickerTrigger = React.forwardRef<HTMLButtonElement, DatePickerTriggerProps>(
  ({ className, placeholder, value, size, hasError, disabled, ...props }, ref) => (
    <button
      className={cn(
        'group rounded-control-large wds-input-focus-visible',
        hasError && 'focus-visible:outline-dynamic-border-danger-elevated-default',
        className,
      )}
      ref={ref}
      disabled={disabled}
      {...props}
    >
      <TextInput
        size={size}
        className={cn(
          'focus-within:outline-hidden',
          hasError
            ? 'group-focus-visible:border-dynamic-border-danger-elevated-default'
            : 'group-focus-visible:border-dynamic-border-primary-elevated-default',
        )}
        variant={hasError ? 'danger' : 'primary'}
        disabled={disabled}
      >
        <TextInput.Input placeholder={placeholder} value={value} readOnly tabIndex={-1} />
        <TextInput.Suffix>
          <TextInput.Icon Icon={IconCalendar} />
        </TextInput.Suffix>
      </TextInput>
    </button>
  ),
);
DatePickerTrigger.displayName = 'DatePickerTrigger';

export { DatePickerTrigger };
