import type { Meta, StoryObj } from '@storybook/react-vite';

import { Textarea } from './Textarea';

const meta = {
  title: 'Components (Deprecated)/Textarea',
  tags: ['autodocs'],
  component: Textarea,
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-xs">
      <Textarea {...args} />
    </div>
  ),
  args: {
    disabled: false,
    hasError: false,
    placeholder: 'Input...',
    value: '',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <div className="flex flex-col gap-4">
        <Textarea placeholder="Disabled" disabled />
        <Textarea placeholder="Disabled" value="Disabled with value" disabled />
        <Textarea placeholder="Error" hasError />
        <Textarea placeholder="Placeholder" />
        <Textarea placeholder="Placeholder" defaultValue="Value" />
        <Textarea placeholder="5 Rows" rows={5} />
      </div>
    </div>
  ),
};
