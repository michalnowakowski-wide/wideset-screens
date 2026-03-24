import { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { cn } from 'src/lib/utils';

import { Button } from '../button/Button';
import { Radio } from './Radio';
import { RadioProps } from './Radio.types';

const variants: RadioProps['variant'][] = ['primary', 'danger'];
const sizes: RadioProps['size'][] = ['lg', 'sm'];

const meta = {
  title: 'Form/Radio/Radio',
  tags: ['autodocs'],
  component: Radio,
  argTypes: {
    size: {
      control: 'radio',
      description: 'The size of the radio button.',
      options: sizes,
      table: {
        type: { summary: "'sm' | 'lg'" },
        defaultValue: { summary: "'lg'" },
      },
    },
    variant: {
      control: 'radio',
      description: 'The visual style variant of the radio button.',
      options: variants,
      table: {
        type: { summary: "'primary' | 'danger'" },
        defaultValue: { summary: "'primary'" },
      },
    },
    label: {
      control: 'text',
      description: 'The label of the radio button',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    description: {
      control: 'text',
      description: 'The description of the radio button. Must be used together with label.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the radio button is disabled',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    value: {
      control: 'text',
      description: 'The value of the radio button. Must be unique within the group.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Radio.Group>
      <Radio {...args} value="option1" />
    </Radio.Group>
  ),
  args: {
    size: 'lg',
    variant: 'primary',
    value: 'option1',
  },
};

interface RadioVariantsGridProps {
  variant: RadioProps['variant'];
}

const RadioVariantsGrid = ({ variant }: RadioVariantsGridProps) => {
  const renderRadios = (state: 'unchecked' | 'checked', disabled = false) => (
    <div className="flex flex-col gap-4">
      <h3
        className={cn('typography-label-sm text-center capitalize', {
          'text-dynamic-primary-disabled': disabled,
        })}
      >
        {disabled ? 'Disabled' : state === 'unchecked' ? 'Unchecked' : 'Checked'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <Radio.Group value={state === 'checked' ? `option-${size}` : undefined}>
            <Radio size={size} variant={variant} disabled={disabled} value={`option-${size}`} />
          </Radio.Group>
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
            {renderRadios('unchecked')}
            {renderRadios('unchecked', true)}
          </div>
          <div className="flex flex-row gap-4 px-2 py-2">
            {renderRadios('checked')}
            {renderRadios('checked', true)}
          </div>
        </div>
      </div>
    </div>
  );
};

export const Variants: Story = {
  args: {
    value: 'option1',
  },
  render: () => (
    <div className="flex flex-col gap-16">
      <RadioVariantsGrid variant="primary" />
      <RadioVariantsGrid variant="danger" />
    </div>
  ),
};

export const WithLabelAndDescription = () => {
  const [value, setValue] = useState<string>('');

  return (
    <Radio.Group value={value} onValueChange={setValue}>
      <Radio value="option1" label="Label" description="This is description" />
    </Radio.Group>
  );
};

export const WithComposedLabelAndDescription = () => {
  return (
    <Radio.Group>
      <Radio value="option1" id="option-clad-1">
        <Radio.Label htmlFor="option-clad-1">Label</Radio.Label>
        <Radio.Description>This is description</Radio.Description>
      </Radio>
    </Radio.Group>
  );
};

export const Controlled = () => {
  const [value, setValue] = useState<string>('option1');

  return (
    <div className="flex flex-row items-center justify-between gap-8">
      <Radio.Group value={value} onValueChange={setValue}>
        <Radio value="option1" label="Label" description="This is description" />
      </Radio.Group>
      <Button onClick={() => setValue(value === 'option1' ? 'option2' : 'option1')}>Toggle</Button>
    </div>
  );
};
