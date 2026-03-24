import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconCalendar, IconFolder } from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Button } from '../button/Button';
import { MultiSelect } from './MultiSelect';

const sizes = ['sm', 'md', 'lg'] as const;

const sampleOptions = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk', variant: 'danger' as const },
];

const meta = {
  title: 'Form/Select/MultiSelect',
  tags: ['autodocs'],
  component: MultiSelect,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      options: ['sm', 'md', 'lg'],
      control: 'radio',
      description: 'Size of the trigger and tags.',
      table: { defaultValue: { summary: 'md' } },
    },
    preset: {
      options: ['border', 'ghost'],
      control: 'radio',
      description: 'Visual preset of the trigger.',
      table: { defaultValue: { summary: 'border' } },
    },
    variant: {
      options: ['primary', 'danger'],
      control: 'radio',
      description: 'Visual variant of the trigger.',
      table: { defaultValue: { summary: 'primary' } },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables trigger and options interaction.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder shown when no values are selected.',
      table: { type: { summary: 'string' } },
    },
    options: {
      control: 'object',
      description: 'Array of selectable options.',
      table: { type: { summary: 'MultiSelectOption[]' } },
    },
    value: {
      control: 'object',
      description: 'Controlled selected values.',
      table: { type: { summary: 'string[]' } },
    },
    defaultValue: {
      control: 'object',
      description: 'Default selected values for uncontrolled mode.',
      table: { type: { summary: 'string[]' } },
    },
    onValueChange: {
      action: 'onValueChange',
      description: 'Called when selected values change.',
      table: { type: { summary: '(value: string[]) => void' } },
    },
    clearable: {
      control: 'boolean',
      description: 'Shows clear button when there is at least one selected value.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    onClear: {
      action: 'onClear',
      description: 'Called when clear button is clicked.',
      table: { type: { summary: '() => void' } },
    },
    hideArrow: {
      control: 'boolean',
      description: 'Hides the chevron icon in trigger.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    maxVisibleTags: {
      control: 'number',
      description: 'Maximum selected tags shown before summary text is used.',
      table: { defaultValue: { summary: '2' }, type: { summary: 'number' } },
    },
    multiValuesLabel: {
      control: 'text',
      description: 'Label used in aggregated selection text, e.g. "2 values selected".',
      table: { defaultValue: { summary: 'values' }, type: { summary: 'string' } },
    },
    className: {
      control: 'text',
      description: 'Additional classes for trigger in wrapper API.',
      table: { type: { summary: 'string' } },
    },
    id: {
      control: 'text',
      description: 'Trigger id in wrapper API.',
      table: { type: { summary: 'string' } },
    },
    name: {
      control: 'text',
      description: 'Trigger name in wrapper API.',
      table: { type: { summary: 'string' } },
    },
    open: {
      control: 'boolean',
      description: 'Controlled open state.',
      table: { type: { summary: 'boolean' } },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Initial open state for uncontrolled mode.',
      table: { type: { summary: 'boolean' } },
    },
    onOpenChange: {
      action: 'onOpenChange',
      description: 'Called when open state changes.',
      table: { type: { summary: '(open: boolean) => void' } },
    },
    portalContainer: {
      control: false,
      description: 'Portal target for dropdown content.',
      table: { type: { summary: 'HTMLElement' } },
    },
    modal: {
      control: 'boolean',
      description: 'Whether dropdown menu should be modal.',
      table: { type: { summary: 'boolean' } },
    },
  },
} satisfies Meta<typeof MultiSelect>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: sampleOptions,
    placeholder: 'Select countries',
  },
  render: (args) => <MultiSelect {...args} portalContainer={document.body} />,
};

type MultiSelectVariantsGridProps = {
  variant?: 'primary' | 'danger';
};

const MultiSelectVariantsGrid = ({ variant = 'primary' }: MultiSelectVariantsGridProps) => {
  const presets: Array<'border' | 'ghost'> = ['border', 'ghost'];

  const renderMultiSelects = (preset: 'border' | 'ghost', disabled = false, hasValue = false) => (
    <div className="flex flex-col gap-6">
      <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
        {disabled ? 'Disabled' : hasValue ? 'With Value' : 'Default'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <MultiSelect
            size={size}
            preset={preset}
            variant={variant}
            disabled={disabled}
            options={sampleOptions}
            placeholder="Select countries"
            defaultValue={hasValue ? ['poland', 'usa'] : undefined}
            portalContainer={document.body}
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col justify-stretch gap-12">
      {presets.map((preset) => (
        <div key={preset} className="flex flex-col gap-8 p-4">
          <h2 className="typography-label-strong-lg text-center capitalize">{preset}</h2>
          <div className="flex flex-row gap-8 p-4">
            {renderMultiSelects(preset)}
            {renderMultiSelects(preset, false, true)}
            {renderMultiSelects(preset, true)}
          </div>
        </div>
      ))}
    </div>
  );
};

export const PrimaryVariants = () => <MultiSelectVariantsGrid variant="primary" />;

export const DangerVariants = () => <MultiSelectVariantsGrid variant="danger" />;

export const Controlled = () => {
  const [value, setValue] = useState<string[]>(['poland']);

  return (
    <div className="flex flex-col gap-4">
      <MultiSelect
        options={sampleOptions}
        value={value}
        onValueChange={setValue}
        portalContainer={document.body}
      />
      <div className="flex gap-2">
        <Button onClick={() => setValue(['germany', 'usa'])} size="sm">
          Set Germany + USA
        </Button>
        <Button onClick={() => setValue([])} size="sm">
          Clear
        </Button>
      </div>
    </div>
  );
};

export const Clearable: Story = {
  args: {
    options: sampleOptions,
    placeholder: 'Select countries',
    clearable: true,
    defaultValue: ['usa', 'germany'],
  },
  render: (args) => <MultiSelect {...args} portalContainer={document.body} />,
};

export const OptionsWithPrefix = () => {
  const [value, setValue] = useState<string[]>([]);

  const prefixOptions = [
    {
      label: 'widelab.co',
      value: 'text',
      prefix: <span className="text-static-strong typography-label-sm">https://</span>,
    },
    {
      label: 'Calendar Events',
      value: 'calendar',
      prefix: <IconCalendar className="text-dynamic-secondary-default size-8" />,
    },
    {
      label: 'Project Files',
      value: 'files',
      prefix: <IconFolder className="text-dynamic-secondary-default size-8" />,
    },
    {
      label: 'John Doe',
      value: 'user',
      prefix: (
        <Avatar
          size="xs"
          src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
          initials="JD"
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <MultiSelect
        size="sm"
        placeholder="Choose repositories (sm)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
        portalContainer={document.body}
      />
      <MultiSelect
        size="md"
        placeholder="Choose repositories (md)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
        portalContainer={document.body}
      />
      <MultiSelect
        size="lg"
        placeholder="Choose repositories (lg)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
        portalContainer={document.body}
      />
    </div>
  );
};

export const Composable = () => {
  const [value, setValue] = useState<string[]>(['poland']);

  const toggleValue = (optionValue: string, checked: boolean | 'indeterminate') => {
    if (checked) {
      setValue((prev) => [...new Set([...prev, optionValue])]);
      return;
    }

    setValue((prev) => prev.filter((item) => item !== optionValue));
  };

  return (
    <MultiSelect.Root>
      <MultiSelect.Trigger asChild>
        <button className="typography-label-sm rounded-control-lg border-dynamic-secondary-default bg-static-highlight-base h-forms-md w-64 border px-9 text-left">
          {value.length ? `${value.length} selected` : 'Select countries'}
        </button>
      </MultiSelect.Trigger>
      <MultiSelect.Content
        usePrimitive={false}
        align="start"
        sideOffset={4}
        portalContainer={document.body}
      >
        <MultiSelect.Item
          option={{ value: 'poland', label: 'Poland' }}
          isSelected={value.includes('poland')}
          isDisabled={false}
          onSelect={() => toggleValue('poland', !value.includes('poland'))}
        />
        <MultiSelect.Item
          option={{ value: 'germany', label: 'Germany' }}
          isSelected={value.includes('germany')}
          isDisabled={false}
          onSelect={() => toggleValue('germany', !value.includes('germany'))}
        />
        <MultiSelect.Item
          option={{ value: 'uk', label: 'UK' }}
          isSelected={value.includes('uk')}
          isDisabled={false}
          onSelect={() => toggleValue('uk', !value.includes('uk'))}
        />
      </MultiSelect.Content>
    </MultiSelect.Root>
  );
};
