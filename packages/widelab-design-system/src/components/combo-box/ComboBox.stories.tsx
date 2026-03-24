import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconCalendar, IconFolder } from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Button } from '../button/Button';
import { ComboBox } from './ComboBox';
import type { ComboBoxOption } from './ComboBox.types';

const sizes = ['sm', 'md', 'lg'] as const;

const sampleOptions: ComboBoxOption[] = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk', variant: 'danger' },
];

const meta = {
  title: 'Form/ComboBox',
  tags: ['autodocs'],
  component: ComboBox,
  parameters: {
    docs: {
      description: {
        component: `
Combination of Select and text input. Allows to search and select options from a list, or to add a custom value.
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
        'Visual variant. Primary uses default colors, danger applies error styling with red border and error colors for validation feedback.',
      table: {
        type: { summary: 'primary | danger' },
        defaultValue: { summary: 'primary' },
      },
    },
    options: {
      control: 'object',
      description:
        'Array of options displayed in the combobox dropdown. Each option must have a value and label, with optional disabled state.',
      table: {
        type: {
          summary: '{ value: string; label: string; disabled?: boolean }[]',
        },
      },
    },
    placeholder: {
      control: 'text',
      description:
        'Placeholder text displayed when no value is selected. Appears in muted color to guide user interaction.',
      table: {
        type: { summary: 'string' },
      },
    },
    size: {
      control: 'radio',
      options: sizes,
      description:
        'Controls the height, padding, and typography size of the trigger and input field. Affects both trigger and dropdown content.',
      table: {
        type: { summary: 'sm | md | lg' },
        defaultValue: { summary: 'md' },
      },
    },
    disabled: {
      control: 'boolean',
      description:
        'Disables the combobox interaction. Shows disabled styling and prevents opening, typing, or value changes.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    clearable: {
      control: 'boolean',
      description:
        'Shows an X button when a value is selected, allowing users to clear the current value.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    disallowCustomValue: {
      control: 'boolean',
      description:
        'Restricts the combobox to existing options only. When enabled, typed input is used for filtering instead of creating custom values.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    className: {
      control: 'text',
      description:
        'Additional CSS classes to apply to the combobox container. Width classes can override the default width.',
      table: {
        type: { summary: 'string' },
      },
    },
    value: {
      control: 'text',
      description:
        'Controlled value of the combobox. Can match an option value or any custom string when custom values are allowed.',
      table: {
        type: { summary: 'string' },
      },
    },
    defaultValue: {
      control: 'text',
      description:
        'Initial value for uncontrolled combobox usage. Sets the default selected option or custom value on first render.',
      table: {
        type: { summary: 'string' },
      },
    },
    onChange: {
      action: 'valueChanged',
      description:
        'Callback fired when the selected option or custom input value changes. Receives the next string value.',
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
    children: {
      control: false,
      description: 'Optional prefix content rendered inside the trigger.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
} satisfies Meta<typeof ComboBox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <ComboBox {...args} />,
  args: {
    options: sampleOptions,
    placeholder: 'Select country',
    size: 'md',
    preset: 'border',
    variant: 'primary',
    clearable: false,
    disabled: false,
    disallowCustomValue: false,
  },
};

export const PrimaryVariants = () => (
  <div className="flex flex-col justify-stretch gap-12">
    {(['border', 'ghost'] as const).map((preset) => (
      <div key={preset} className="flex flex-col gap-8 p-4">
        <h2 className="typography-label-strong-lg text-center capitalize">{preset}</h2>
        <div className="flex flex-row gap-8 p-4">
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              Default
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="primary"
                  options={sampleOptions}
                  placeholder="Select country"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              With Value
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="primary"
                  options={sampleOptions}
                  placeholder="Select country"
                  defaultValue="poland"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              Disabled
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="primary"
                  disabled
                  options={sampleOptions}
                  placeholder="Select country"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const DangerVariants = () => (
  <div className="flex flex-col justify-stretch gap-12">
    {(['border', 'ghost'] as const).map((preset) => (
      <div key={preset} className="flex flex-col gap-8 p-4">
        <h2 className="typography-label-strong-lg text-center capitalize">{preset}</h2>
        <div className="flex flex-row gap-8 p-4">
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              Default
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="danger"
                  options={sampleOptions}
                  placeholder="Select country"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              With Value
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="danger"
                  options={sampleOptions}
                  placeholder="Select country"
                  defaultValue="poland"
                />
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
              Disabled
            </h3>
            {sizes.map((size) => (
              <div key={size} className="flex justify-center">
                <ComboBox
                  className="w-72"
                  size={size}
                  preset={preset}
                  variant="danger"
                  disabled
                  options={sampleOptions}
                  placeholder="Select country"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);

export const Controlled = () => {
  const [value, setValue] = useState(sampleOptions[0].value);

  return (
    <div className="flex flex-col gap-4">
      <ComboBox
        options={sampleOptions}
        placeholder="Select country"
        value={value}
        onChange={setValue}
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
  <ComboBox options={sampleOptions} placeholder="Select country" clearable />
);

export const OptionsWithPrefix = () => {
  const [value, setValue] = useState('');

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
      {sizes.map((size) => (
        <ComboBox
          key={size}
          size={size}
          placeholder={`Choose repository (${size})`}
          options={prefixOptions}
          value={value}
          onChange={setValue}
        />
      ))}
    </div>
  );
};

export const CustomValue = () => {
  const [value, setValue] = useState('poland');

  return (
    <div className="flex flex-col gap-4">
      <ComboBox
        className="w-72"
        options={sampleOptions}
        placeholder="Type or select"
        value={value}
        onChange={setValue}
      />
      <div className="flex gap-2">
        <Button onClick={() => setValue('poland')} size="sm">
          Set to Poland
        </Button>
        <Button onClick={() => setValue('Widelabland')} size="sm">
          Set custom value
        </Button>
      </div>
    </div>
  );
};

export const DisallowCustomValue: Story = {
  render: (args) => <ComboBox {...args} />,
  args: {
    options: sampleOptions,
    placeholder: 'Type to filter and select',
    size: 'md',
    preset: 'border',
    variant: 'primary',
    clearable: false,
    disabled: false,
    disallowCustomValue: true,
  },
};

export const WithScroll = () => {
  const manyOptions = Array.from({ length: 30 }, (_, index) => ({
    value: `option-${index + 1}`,
    label: `Option ${index + 1}`,
  }));

  return <ComboBox className="w-72" options={manyOptions} placeholder="Type or select" />;
};

export const Composable = () => {
  const [value, setValue] = useState('poland');

  return (
    <ComboBox options={sampleOptions} value={value} onChange={setValue}>
      <ComboBox.Trigger
        className="w-72"
        size="md"
        preset="border"
        variant="primary"
        placeholder="Select country"
      />
      <ComboBox.Content>{(option) => <ComboBox.Item value={option.value} />}</ComboBox.Content>
    </ComboBox>
  );
};
