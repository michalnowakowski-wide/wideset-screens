import React from 'react';
import { TextInput } from 'src/components/text-input/TextInput';
import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton } from '../button/IconButton';
import {
  selectClearButtonIconVariants,
  selectClearButtonVariants,
} from '../select/Select.variants';
import { useComboBoxContext } from './ComboBox.context';
import { ComboBoxProps } from './ComboBox.types';
import { ComboBoxContent } from './ComboBoxContent';
import { ComboBoxItem } from './ComboBoxItem';
import { ComboBoxRoot } from './ComboBoxRoot';
import { ComboBoxTrigger } from './ComboBoxTrigger';

interface ComboBoxCompoundComponent extends React.FC<ComboBoxProps> {
  Trigger: typeof ComboBoxTrigger;
  Content: typeof ComboBoxContent;
  Item: typeof ComboBoxItem;
  Prefix: typeof TextInput.Prefix;
  Icon: typeof TextInput.Icon;
}

const ComboBoxBody = ({
  className,
  children,
  placeholder,
  size,
  preset,
  disabled,
  variant,
}: Pick<
  ComboBoxProps,
  'className' | 'children' | 'placeholder' | 'size' | 'preset' | 'disabled' | 'variant'
>) => {
  const { options, currentValue, hasClearButton, onClear, filteredOptions } = useComboBoxContext();

  const selectedOption = options?.find((option) => option.value === currentValue);

  const triggerChildren =
    children ??
    (selectedOption?.prefix ? <TextInput.Prefix>{selectedOption.prefix}</TextInput.Prefix> : null);

  const hasPrefix = React.Children.toArray(triggerChildren).some(
    (child) => React.isValidElement(child) && child.type === TextInput.Prefix,
  );

  return (
    <>
      <ComboBoxTrigger
        className={cn('relative w-64', className)}
        size={size}
        variant={variant}
        preset={preset}
        disabled={disabled}
        hasPrefix={hasPrefix}
        placeholder={placeholder}
      >
        {triggerChildren}
      </ComboBoxTrigger>
      {hasClearButton && (
        <IconButton
          onClick={onClear}
          aria-label="Clear selection"
          icon={IconClose}
          preset="ghost"
          variant={variant}
          className={selectClearButtonVariants({ size, hideArrow: false })}
          iconClassName={selectClearButtonIconVariants({ size })}
        />
      )}
      {filteredOptions.length > 0 && (
        <ComboBoxContent>
          {filteredOptions.map((option) => (
            <ComboBoxItem key={option.value} value={option.value} />
          ))}
        </ComboBoxContent>
      )}
    </>
  );
};

const ComboBox = (({
  options,
  placeholder,
  className,
  children,
  clearable,
  disallowCustomValue,
  value,
  defaultValue,
  onChange,
  onClear,
  size,
  preset,
  disabled,
  variant = 'primary',
}: ComboBoxProps) => {
  const isComposable = React.Children.toArray(children).some(
    (child) =>
      React.isValidElement(child) &&
      (child.type === ComboBoxTrigger || child.type === ComboBoxContent),
  );

  return (
    <ComboBoxRoot
      options={options}
      clearable={clearable}
      disallowCustomValue={disallowCustomValue}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onClear={onClear}
      disabled={disabled}
    >
      {isComposable ? (
        children
      ) : (
        <ComboBoxBody
          className={className}
          placeholder={placeholder}
          size={size}
          preset={preset}
          disabled={disabled}
          variant={variant}
        >
          {children}
        </ComboBoxBody>
      )}
    </ComboBoxRoot>
  );
}) as ComboBoxCompoundComponent;

ComboBox.Trigger = ComboBoxTrigger;
ComboBox.Content = ComboBoxContent;
ComboBox.Item = ComboBoxItem;
ComboBox.Prefix = TextInput.Prefix;
ComboBox.Icon = TextInput.Icon;

export { ComboBox };
