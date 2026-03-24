import React from 'react';
import { IconSearch } from 'src/icons';
import { cn } from 'src/lib/utils';

import { TextInput } from '../text-input/TextInput';
import type { SearchProps } from './Search.types';

export const Search = React.forwardRef<HTMLDivElement, SearchProps>(
  (
    {
      preset = 'border',
      size = 'md',
      variant,
      className,
      clearable,
      value,
      defaultValue,
      onChange,
      onClear,
      ...inputProps
    },
    ref,
  ) => (
    <TextInput
      ref={ref}
      preset={preset}
      size={size}
      variant={variant}
      clearable={clearable}
      className={className}
      value={value}
      defaultValue={defaultValue}
      onChange={onChange}
      onClear={onClear}
      {...inputProps}
    >
      <TextInput.Prefix className="border-r-0">
        <TextInput.Icon Icon={IconSearch} />
      </TextInput.Prefix>
      <TextInput.Input {...inputProps} className={cn('pl-0')} />
    </TextInput>
  ),
);

Search.displayName = 'Search';
