import type { Meta, StoryObj } from '@storybook/react-vite';

import { SectionMessage, SectionMessageProps } from './SectionMessage';

const meta = {
  title: 'Components (Deprecated)/SectionMessage',
  tags: ['autodocs'],
  component: SectionMessage,
  argTypes: {
    withIcon: { control: 'boolean' },
  },
} satisfies Meta<typeof SectionMessage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <SectionMessage {...args}>
      <SectionMessage.Title>This account has been permanently deleted</SectionMessage.Title>
      <SectionMessage.Description>
        You`re not allowed to change these restrictions. It`s either due to the restrictions on the
        page, or permission settings for this space.
      </SectionMessage.Description>
      <SectionMessage.ActionsContainer>
        <SectionMessage.Action
          onClick={() => {
            console.log('action clicked');
          }}
        >
          Learn more
        </SectionMessage.Action>
        <SectionMessage.Action
          onClick={() => {
            console.log('another action clicked');
          }}
        >
          Another action
        </SectionMessage.Action>
        <SectionMessage.Action
          onClick={() => {
            console.log('3rd action clicked');
          }}
        >
          Third action
        </SectionMessage.Action>
      </SectionMessage.ActionsContainer>
    </SectionMessage>
  ),
  args: {
    withIcon: true,
  },
};

const variants: SectionMessageProps['variant'][] = ['negative', 'notice', 'positive', 'info'];

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-4">
          <SectionMessage variant={variant}>
            <SectionMessage.Title>This account has been permanently deleted</SectionMessage.Title>
            <SectionMessage.Description>
              You`re not allowed to change these restrictions. It`s either due to the restrictions
              on the page, or permission settings for this space.
            </SectionMessage.Description>
            <SectionMessage.ActionsContainer>
              <SectionMessage.Action
                onClick={() => {
                  console.log('action clicked');
                }}
              >
                Learn more
              </SectionMessage.Action>
            </SectionMessage.ActionsContainer>
          </SectionMessage>
        </div>
      ))}
    </div>
  ),
  args: {},
};
