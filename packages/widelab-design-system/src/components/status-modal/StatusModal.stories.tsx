import type { StoryObj } from '@storybook/react-vite';

import { Button } from '../button/Button';
import { StatusModal } from './StatusModal';
import { StatusModalOrientation, StatusModalStatus } from './StatusModal.types';

const statuses: StatusModalStatus[] = ['neutral', 'positive', 'notice', 'information', 'error'];
const orientations: StatusModalOrientation[] = ['horizontal', 'vertical'];

const meta = {
  title: 'Components/Modal/StatusModal',
  tags: ['autodocs'],
  component: StatusModal,
  argTypes: {
    status: {
      control: 'radio',
      options: statuses,
      description: 'Status that controls the icon style and color.',
      table: {
        defaultValue: { summary: 'neutral' },
      },
    },
    orientation: {
      control: 'radio',
      options: orientations,
      description: 'Layout orientation for title and content alignment.',
      table: {
        defaultValue: { summary: 'horizontal' },
      },
    },
    showCloseButton: {
      control: 'boolean',
      description: 'Shows the close button in the top right corner.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    open: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <StatusModal.Root {...args}>
      <StatusModal.Trigger asChild>
        <Button size="md">Open status modal</Button>
      </StatusModal.Trigger>
      <StatusModal.Container>
        <StatusModal.Title>Status Modal Title</StatusModal.Title>
        <StatusModal.Content>
          This is status modal content. It supports status-driven icon styles and orientation.
        </StatusModal.Content>
        <StatusModal.Footer>
          <StatusModal.Close asChild>
            <Button variant="secondary" preset="border">
              Cancel
            </Button>
          </StatusModal.Close>
          <StatusModal.Close asChild>
            <Button preset="filled">Confirm</Button>
          </StatusModal.Close>
        </StatusModal.Footer>
      </StatusModal.Container>
    </StatusModal.Root>
  ),
  args: {
    status: 'neutral',
    orientation: 'horizontal',
    showCloseButton: true,
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {orientations.map((orientation) => (
        <div key={orientation} className="flex flex-wrap gap-6">
          {statuses.map((status) => (
            <StatusModal.Root
              key={`${orientation}-${status}`}
              status={status}
              orientation={orientation}
            >
              <StatusModal.Trigger asChild>
                <Button size="md">
                  {status} {orientation}
                </Button>
              </StatusModal.Trigger>
              <StatusModal.Container>
                <StatusModal.Title>
                  {status} {orientation}
                </StatusModal.Title>
                <StatusModal.Content>
                  Content for <strong>{status}</strong> status in <strong>{orientation}</strong>{' '}
                  orientation.
                </StatusModal.Content>
                <StatusModal.Footer>
                  <StatusModal.Close asChild>
                    <Button variant="secondary" preset="border" size="sm">
                      Cancel
                    </Button>
                  </StatusModal.Close>
                  <StatusModal.Close asChild>
                    <Button variant="secondary" preset="border" size="sm">
                      Continue
                    </Button>
                  </StatusModal.Close>
                </StatusModal.Footer>
              </StatusModal.Container>
            </StatusModal.Root>
          ))}
        </div>
      ))}
    </div>
  ),
};
