import { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { cn } from 'src/lib/utils';

import { Button } from '../button/Button';
import { Checkbox } from './Checkbox';
import { CheckboxProps } from './Checkbox.types';

const variants: CheckboxProps['variant'][] = ['primary', 'danger'];
const sizes: CheckboxProps['size'][] = ['lg', 'sm'];

const meta = {
  title: 'Components/Checkbox/Checkbox',
  tags: ['autodocs'],
  component: Checkbox,
  argTypes: {
    size: {
      control: 'radio',
      description: 'The size of the checkbox.',
      options: sizes,
      table: {
        type: { summary: "'sm' | 'lg'" },
        defaultValue: { summary: "'lg'" },
      },
    },
    variant: {
      control: 'radio',
      description: 'The visual style variant of the checkbox.',
      options: variants,
      table: {
        type: { summary: "'primary' | 'danger'" },
        defaultValue: { summary: "'primary'" },
      },
    },
    label: {
      control: 'text',
      description: 'The label of the checkbox',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    description: {
      control: 'text',
      description: 'The description of the checkbox. Must be used together with label.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the checkbox is disabled',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    checked: {
      control: 'radio',
      options: [false, true, 'indeterminate'],
      description:
        'The controlled checked state of the checkbox. Must be used in conjunction with onCheckedChange',
      table: {
        type: { summary: "boolean | 'indeterminate'" },
        defaultValue: { summary: 'false' },
      },
    },
    onCheckedChange: {
      action: 'onCheckedChange',
      description: 'Event handler called when the checked state of the checkbox changes',
      table: {
        type: { summary: '(value: boolean | "indeterminate") => void' },
      },
    },
    defaultChecked: {
      control: 'boolean',
      description:
        'The checked state of the checkbox when it is initially rendered. Use when you do not need to control its checked state',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    required: {
      control: 'boolean',
      description: 'Whether the checkbox is required',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    name: {
      control: 'text',
      description:
        'The name of the checkbox. Submitted with its owning form as part of a name/value pair',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    value: {
      control: 'text',
      description: 'The value given as data when submitted with a name',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'on'" },
      },
    },
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Checkbox {...args} />,
  args: {
    size: 'lg',
    variant: 'primary',
  },
};

interface CheckboxVariantsGridProps {
  variant: CheckboxProps['variant'];
}

const CheckboxVariantsGrid = ({ variant }: CheckboxVariantsGridProps) => {
  const renderCheckboxes = (state: 'unchecked' | 'checked' | 'indeterminate', disabled = false) => (
    <div className="flex flex-col gap-4">
      <h3
        className={cn('typography-label-sm text-center capitalize', {
          'text-dynamic-primary-disabled': disabled,
        })}
      >
        {disabled
          ? 'Disabled'
          : state === 'unchecked'
            ? 'Unchecked'
            : state === 'checked'
              ? 'Checked'
              : 'Indeterminate'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <Checkbox
            size={size}
            variant={variant}
            disabled={disabled}
            checked={
              state === 'checked' ? true : state === 'indeterminate' ? 'indeterminate' : false
            }
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex justify-stretch gap-12">
      <div className="flex flex-col gap-4 px-2 py-2">
        <h2 className="typography-label-strong-lg text-center capitalize">{variant}</h2>
        <div className="flex flex-row gap-16">
          <div className="flex flex-row gap-4 px-2 py-2">
            {renderCheckboxes('unchecked')}
            {renderCheckboxes('unchecked', true)}
          </div>
          <div className="flex flex-row gap-4 px-2 py-2">
            {renderCheckboxes('checked')}
            {renderCheckboxes('checked', true)}
          </div>
          <div className="flex flex-row gap-4 px-2 py-2">
            {renderCheckboxes('indeterminate')}
            {renderCheckboxes('indeterminate', true)}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <CheckboxVariantsGrid variant="primary" />
      <CheckboxVariantsGrid variant="danger" />
    </div>
  ),
};

export const WithLabelAndDescription = () => (
  <Checkbox label="Label" description="This is description" />
);

export const WithComposedLabelAndDescription = () => {
  return (
    <Checkbox id="checkbox-clad-1">
      <Checkbox.Label htmlFor="checkbox-clad-1">Label</Checkbox.Label>
      <Checkbox.Description>This is description</Checkbox.Description>
    </Checkbox>
  );
};

export const Controlled = () => {
  const [checked, setChecked] = useState<boolean | 'indeterminate'>(false);

  return (
    <div className="flex flex-row items-center justify-between gap-8">
      <Checkbox
        label="Label"
        description="This is description"
        checked={checked}
        onCheckedChange={setChecked}
      />
      <Button onClick={() => setChecked(!checked)}>Toggle</Button>
    </div>
  );
};
