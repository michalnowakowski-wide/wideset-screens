import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconCalendar, IconFolder } from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Button } from '../button/Button';
import { Select } from './Select';
import { SelectOption } from './Select.types';

const sizes = ['sm', 'md', 'lg'] as const;

const sampleOptions: SelectOption[] = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk', variant: 'danger' },
];

const meta = {
  title: 'Form/Select/Select',
  tags: ['autodocs'],
  component: Select,
  parameters: {
    docs: {
      description: {
        component: `
A flexible dropdown select component built on Radix UI primitives. Supports controlled and uncontrolled usage, 
prefix elements, error states, and customizable styling.
        `,
      },
    },
    layout: 'centered',
  },
  argTypes: {
    preset: {
      control: 'radio',
      options: ['border', 'ghost'],
      description:
        'Visual style variant. Border adds visible border and background, ghost has transparent background with subtle hover states.',
      table: {
        type: { summary: 'border | ghost' },
        defaultValue: { summary: 'border' },
      },
    },
    variant: {
      control: 'radio',
      options: ['primary', 'danger'],
      description:
        'Visual variant. Primary uses default colors, danger applies error styling with red border and error colors for form validation feedback.',
      table: {
        type: { summary: 'primary | danger' },
        defaultValue: { summary: 'primary' },
      },
    },
    options: {
      control: 'object',
      description:
        'Array of options to display in the select dropdown. Each option must have a value and label, with optional disabled state and prefix element (icon, avatar, text).',
      table: {
        type: {
          summary: '{ value: string; label: string; disabled?: boolean; prefix?: ReactNode }[]',
        },
      },
    },
    placeholder: {
      control: 'text',
      description:
        'Placeholder text displayed when no option is selected. Appears in muted color to guide user interaction.',
      table: {
        type: { summary: 'string' },
      },
    },
    size: {
      control: 'radio',
      options: sizes,
      description:
        'Controls the height, padding, and typography size of the select trigger. Affects both trigger and dropdown content.',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    disabled: {
      control: 'boolean',
      description:
        'Disables the select interaction. Shows disabled styling and prevents opening dropdown or value changes.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    clearable: {
      control: 'boolean',
      description:
        'Shows an X button when a value is selected, allowing users to clear the selection. Only appears when value is set and select is not disabled.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    hideArrow: {
      control: 'boolean',
      description: 'Hides the default dropdown arrow icon on the right side of the trigger.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description:
        'Additional CSS classes to apply to the select container. Width classes (e.g., "w-80", "w-[400px]") will override the width prop.',
      table: {
        type: { summary: 'string' },
      },
    },
    id: {
      control: 'text',
      description:
        'HTML id attribute for the select trigger, useful for form labels and accessibility.',
      table: {
        type: { summary: 'string' },
      },
    },
    name: {
      control: 'text',
      description: 'HTML name attribute for form submission and identification.',
      table: {
        type: { summary: 'string' },
      },
    },
    value: {
      control: 'text',
      description:
        'Controlled value of the select. Must match one of the option values. Use with onValueChange for controlled component.',
      table: {
        type: { summary: 'string' },
      },
    },
    defaultValue: {
      control: 'text',
      description:
        'Initial value for uncontrolled select. Sets the default selected option on first render.',
      table: {
        type: { summary: 'string' },
      },
    },
    onValueChange: {
      action: 'valueChanged',
      description:
        'Callback fired when user selects an option. Receives the selected option value as parameter.',
      table: {
        type: { summary: '(value: string) => void' },
      },
    },
    onClear: {
      action: 'reset',
      description:
        'Callback fired when the clear button is clicked. Use for custom reset logic beyond clearing the value.',
      table: {
        type: { summary: '() => void' },
      },
    },
    onOpenChange: {
      action: 'openChanged',
      description:
        'Callback fired when dropdown opens or closes. Receives boolean indicating open state.',
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Select {...args} />,
  args: {
    options: sampleOptions,
    placeholder: 'Select country',
    size: 'md',
    preset: 'border',
    variant: 'primary',
  },
};

type SelectVariantsGridProps = {
  variant?: 'primary' | 'danger';
};

const SelectVariantsGrid = ({ variant = 'primary' }: SelectVariantsGridProps) => {
  const presets: Array<'border' | 'ghost'> = ['border', 'ghost'];
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];

  const renderSelects = (preset: 'border' | 'ghost', disabled = false, hasValue = false) => (
    <div className="flex flex-col gap-6">
      <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
        {disabled ? 'Disabled' : hasValue ? 'With Value' : 'Default'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <Select
            size={size}
            preset={preset}
            variant={variant}
            disabled={disabled}
            options={sampleOptions}
            placeholder="Select country"
            defaultValue={hasValue ? 'poland' : undefined}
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
            {renderSelects(preset)}
            {renderSelects(preset, false, true)}
            {renderSelects(preset, true)}
          </div>
        </div>
      ))}
    </div>
  );
};

export const PrimaryVariants = () => <SelectVariantsGrid variant="primary" />;

export const DangerVariants = () => <SelectVariantsGrid variant="danger" />;

export const Controlled = () => {
  const [value, setValue] = useState<string>(sampleOptions[0].value);

  return (
    <div className="flex flex-col gap-4">
      <Select
        options={sampleOptions}
        placeholder="Select country"
        value={value}
        onValueChange={setValue}
      />
      <div className="flex gap-2">
        <Button onClick={() => setValue('germany')} size="sm">
          Set to Germany
        </Button>
        <Button onClick={() => setValue('poland')} size="sm">
          Set to Poland
        </Button>
      </div>
    </div>
  );
};

export const Clearable = () => (
  <Select options={sampleOptions} placeholder="Select country" clearable />
);

export const OptionsWithPrefix = () => {
  const [value, setValue] = useState<string>('');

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
      <Select
        size="sm"
        placeholder="Choose repository (sm)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
      />
      <Select
        size="md"
        placeholder="Choose repository (md)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
      />
      <Select
        size="lg"
        placeholder="Choose repository (lg)"
        options={prefixOptions}
        value={value}
        onValueChange={setValue}
      />
    </div>
  );
};

export const WithSeparator = () => {
  const [value, setValue] = useState<string>('');

  return (
    <Select.Root value={value} onValueChange={setValue}>
      <Select.Trigger size="md" preset="border">
        <Select.Value placeholder="Select option" />
      </Select.Trigger>
      <Select.Content position="popper">
        <Select.Group>
          <Select.Label>European Countries</Select.Label>
          <Select.Option value="poland">Poland</Select.Option>
          <Select.Option value="germany">Germany</Select.Option>
          <Select.Option value="uk">UK</Select.Option>
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <Select.Label>North American Countries</Select.Label>
          <Select.Option value="usa">USA</Select.Option>
          <Select.Option value="canada">Canada</Select.Option>
        </Select.Group>
        <Select.Separator />
        <Select.Group>
          <Select.Label>Asian Countries</Select.Label>
          <Select.Option value="japan">Japan</Select.Option>
          <Select.Option value="china">China</Select.Option>
          <Select.Option value="india">India</Select.Option>
        </Select.Group>
      </Select.Content>
    </Select.Root>
  );
};

export const WithScrollButtons = () => {
  const [value, setValue] = useState<string>('');

  const manyOptions = Array.from({ length: 30 }, (_, i) => ({
    value: `option-${i + 1}`,
    label: `Option ${i + 1}`,
  }));

  return (
    <Select.Root value={value} onValueChange={setValue}>
      <Select.Trigger size="md" preset="border">
        <Select.Value placeholder="Select from many options" />
      </Select.Trigger>
      <Select.Content>
        {manyOptions.map((option) => (
          <Select.Option key={option.value} value={option.value}>
            {option.label}
          </Select.Option>
        ))}
      </Select.Content>
    </Select.Root>
  );
};
