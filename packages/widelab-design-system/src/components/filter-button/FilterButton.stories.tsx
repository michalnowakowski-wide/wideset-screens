import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Checkbox } from '../checkbox/Checkbox';
import { FilterButton, type FilterButtonProps } from './FilterButton';

const sampleOptions: FilterButtonProps['options'] = [
  { label: 'Poland ❤', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk' },
];

const meta = {
  title: 'Components/FilterButton',
  tags: ['autodocs'],
  component: FilterButton,
  argTypes: {
    size: {
      options: ['sm', 'md', 'lg'],
      control: 'radio',
      description: 'The size of the filter button.',
      table: { defaultValue: { summary: 'sm' } },
    },
    disabled: {
      control: 'boolean',
      description: 'When true, the filter button is disabled.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text shown when no options are selected.',
      table: { defaultValue: { summary: 'Filter' }, type: { summary: 'string' } },
    },
    label: {
      control: 'text',
      description: 'Label text shown when options are selected.',
      table: { defaultValue: { summary: 'Filter' }, type: { summary: 'string' } },
    },
    options: {
      control: 'object',
      description: 'Array of selectable options.',
      table: { type: { summary: 'FilterButtonOption[]' } },
    },
    value: {
      control: 'object',
      description: 'Controlled value (array of selected option values).',
      table: { type: { summary: 'string[]' } },
    },
    defaultValue: {
      control: 'object',
      description: 'Default value for uncontrolled usage.',
      table: { type: { summary: 'string[]' } },
    },
    onChange: {
      action: 'onChange',
      description: 'Callback fired when selected values change.',
      table: { type: { summary: '(value: string[]) => void' } },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes for the filter button.',
      table: { type: { summary: 'string' } },
    },
  },
} satisfies Meta<typeof FilterButton>;

export default meta;
type Story = StoryObj<typeof FilterButton>;

export const Default: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [selectedItems, setSelectedItems] = useState<string[]>([]);

    return <FilterButton {...args} value={selectedItems} onChange={setSelectedItems} />;
  },
  args: {
    options: sampleOptions,
    placeholder: 'Filter',
    label: 'Filter',
    size: 'sm',
    disabled: false,
  },
};

export const AllSizes = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  return (
    <div className="inline-flex w-auto gap-10">
      {['sm', 'md', 'lg'].map((size) => (
        <FilterButton
          key={size}
          options={sampleOptions}
          placeholder="Select country"
          value={selectedItems}
          onChange={setSelectedItems}
          size={size as FilterButtonProps['size']}
        />
      ))}
    </div>
  );
};

export const Disabled = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>(
    sampleOptions.slice(0, 2).map((option) => option.value),
  );

  return (
    <div className="inline-flex w-auto gap-10">
      <FilterButton
        options={sampleOptions}
        onChange={setSelectedItems}
        value={selectedItems}
        disabled
      />
      <FilterButton options={sampleOptions} onChange={() => {}} disabled />
    </div>
  );
};

export const CustomPlaceholderAndLabel = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  return (
    <FilterButton
      options={sampleOptions}
      placeholder="Select country"
      onChange={setSelectedItems}
      value={selectedItems}
      label="Country"
    />
  );
};

export const DefaultValue = () => (
  <FilterButton
    options={sampleOptions}
    placeholder="Select country"
    className="mb-10"
    onChange={() => {}}
    defaultValue={['poland']}
  />
);

export const Controlled = () => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  return (
    <div className="inline-flex w-auto flex-col gap-10">
      <FilterButton
        options={sampleOptions}
        placeholder="Select country"
        value={selectedItems}
        onChange={setSelectedItems}
      />
      <Checkbox
        label={`Select ${sampleOptions[0].label}`}
        onCheckedChange={(checked) =>
          setSelectedItems((items) =>
            checked
              ? [...items.filter((item) => item !== sampleOptions[0].value), sampleOptions[0].value]
              : items.filter((item) => item !== sampleOptions[0].value),
          )
        }
        checked={selectedItems.includes(sampleOptions[0].value)}
      />
    </div>
  );
};
