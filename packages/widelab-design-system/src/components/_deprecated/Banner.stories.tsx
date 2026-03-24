import type { Meta, StoryObj } from '@storybook/react-vite';

import { Banner, BannerProps } from './Banner';

const meta = {
  title: 'Components (Deprecated)/Banner',
  tags: ['autodocs'],
  component: Banner,
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Banner {...args}>
      Banner message
      <Banner.Action onClick={() => console.log('Banner action!')}>Label</Banner.Action>
    </Banner>
  ),
  args: {
    onDismiss: () => console.log('Banner dismissed!'),
  },
};

const variants: BannerProps['variant'][] = ['negative', 'notice', 'positive', 'info', 'neutral'];

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <Banner variant={variant} emphasis="low" {...args}>
            Message
            <Banner.Action onClick={() => console.log('Banner action!')}>Label</Banner.Action>
          </Banner>
          <Banner {...args} variant={variant} emphasis="high">
            Message
            <Banner.Action onClick={() => console.log('Banner action!')}>Label</Banner.Action>
          </Banner>
        </div>
      ))}
    </div>
  ),
  args: {
    onDismiss: () => console.log('Banner dismissed!'),
  },
};
