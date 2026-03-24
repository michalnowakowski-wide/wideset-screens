import type { Meta, StoryObj } from '@storybook/react-vite';

import { Toast, ToastProps } from './Toast';

const meta = {
  title: 'Components (Deprecated)/Toast',
  tags: ['autodocs'],
  component: Toast,
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Toast {...args}>
      Toast message
      <Toast.Action onClick={() => console.log('Toast action!')}>Label</Toast.Action>
    </Toast>
  ),
  args: {
    onDismiss: () => console.log('Toast dismissed!'),
  },
};

const variants: ToastProps['variant'][] = ['negative', 'neutral'];

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <Toast variant={variant} {...args}>
            Message
            <Toast.Action onClick={() => console.log('Toast action!')}>Label</Toast.Action>
          </Toast>
        </div>
      ))}
    </div>
  ),
  args: {
    onDismiss: () => console.log('Toast dismissed!'),
  },
};
