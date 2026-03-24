import { Meta, StoryObj } from '@storybook/react-vite';

import { Radio } from './Radio';
import { RadioGroup } from './RadioGroup';

const meta = {
  title: 'Form/Radio/RadioGroup',
  tags: ['autodocs'],
  component: RadioGroup,
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
        defaultValue: { summary: "'vertical'" },
      },
    },
    children: {
      control: false,
      description: 'The children of the radio group',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
    value: {
      control: 'text',
      description: 'The controlled value of the radio group',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onValueChange: {
      action: 'onValueChange',
      description: 'Event handler called when the value of the radio group changes',
      table: {
        type: { summary: '(value: string) => void' },
      },
    },
    defaultValue: {
      control: 'text',
      description:
        'The value of the radio group when it is initially rendered. Use when you do not need to control its value',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GroupVertical: Story = {
  render: (args) => (
    <Radio.Group {...args}>
      <Radio value="option1" label="Option 1" description="Description of option 1" />
      <Radio value="option2" label="Option 2" description="Description of option 2" />
      <Radio value="option3" label="Option 3" description="Description of option 3" />
    </Radio.Group>
  ),
  args: {
    orientation: 'vertical',
  },
};

export const GroupHorizontal: Story = {
  render: () => (
    <RadioGroup orientation="horizontal">
      <Radio value="option1" label="Option 1" description="Description of option 1" />
      <Radio value="option2" label="Option 2" description="Description of option 2" />
      <Radio value="option3" label="Option 3" description="Description of option 3" />
    </RadioGroup>
  ),
};

export const WithChildrenVariants = () => (
  <Radio.Group defaultValue="option2">
    <Radio value="option1" id="option-cd-1" disabled>
      <Radio.Label htmlFor="option-cd-1">Option 1 (disabled)</Radio.Label>
      <Radio.Description>This option is disabled</Radio.Description>
    </Radio>
    <Radio value="option2" id="option-cd-2" variant="danger">
      <Radio.Label htmlFor="option-cd-2">Option 2 (danger)</Radio.Label>
      <Radio.Description>This option is selected</Radio.Description>
    </Radio>
    <Radio value="option3" id="option-cd-3">
      <Radio.Label htmlFor="option-cd-3">Option 3</Radio.Label>
      <Radio.Description>This option is available</Radio.Description>
    </Radio>
  </Radio.Group>
);
