import type { Meta, StoryObj } from '@storybook/react-vite';

import { Switch } from './Switch';
import { SwitchProps } from './Switch.types';

const meta = {
  title: 'Components/Switch',
  tags: ['autodocs'],
  component: Switch,
  argTypes: {
    size: {
      options: ['sm', 'lg'],
      control: 'select',
      description: 'Size of the switch',
      table: { defaultValue: { summary: 'lg' }, type: { summary: "'sm' | 'lg'" } },
    },
    labelPosition: {
      options: ['left', 'right'],
      control: 'select',
      description: 'Position of label in accordance to the Switch',
      table: { defaultValue: { summary: 'right' }, type: { summary: "'left' | 'right'" } },
    },
    label: {
      control: 'text',
      description: 'Label of the switch',
      table: { defaultValue: { summary: 'undefined' }, type: { summary: 'string' } },
    },
    disabled: {
      control: 'boolean',
      description: 'When true, the switch is disabled.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    checked: {
      control: 'boolean',
      description:
        'The controlled checked state of the switch. Must be used in conjunction with onCheckedChange',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onCheckedChange: {
      action: 'onCheckedChange',
      description: 'Event handler called when the checked state of the switch changes',
      table: {
        type: { summary: '(value: boolean | "indeterminate") => void' },
      },
    },
    defaultChecked: {
      control: 'boolean',
      description: 'When true, the switch is checked by default.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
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
        'The name of the switch. Submitted with its owning form as part of a name/value pair',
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
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: SwitchProps) => <Switch {...args} />,
};

export const LabelAlignments: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-8">
      <Switch label="Label left" labelPosition="left" />
      <Switch label="Label right" labelPosition="right" />
    </div>
  ),
};

export const WithComposedLabel = () => {
  return (
    <Switch id="switch-cl-1">
      <Switch.Label htmlFor="switch-cl-1">Label</Switch.Label>
    </Switch>
  );
};
