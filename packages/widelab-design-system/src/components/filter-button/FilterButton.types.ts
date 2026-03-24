import { type VariantProps } from 'class-variance-authority';
import { ButtonHTMLAttributes } from 'react';

import { filterButtonTriggerVariants } from './FilterButton.variants';

export type FilterButtonOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

export type FilterButtonProps = {
  options: FilterButtonOption[];
  placeholder?: string;
  onChange: (value: string[]) => void;
  value?: string[];
  defaultValue?: string[];
  label?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> &
  VariantProps<typeof filterButtonTriggerVariants>;
