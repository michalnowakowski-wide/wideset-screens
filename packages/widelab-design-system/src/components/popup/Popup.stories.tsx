import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconClose } from 'src/icons';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { Popup } from './Popup';
import { PopupContainer } from './PopupContainer';

const meta = {
  title: 'Components/Popup',
  tags: ['autodocs'],
  component: PopupContainer,
  argTypes: {
    persistent: {
      control: 'boolean',
      description: 'Prevents closing the popup by outside click and Escape key.',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    align: {
      control: 'radio',
      options: ['start', 'center', 'end'],
      description: 'The preferred alignment against the trigger.',
      table: {
        defaultValue: { summary: 'start' },
      },
    },
    sideOffset: {
      control: 'number',
      description: 'Distance in pixels from the trigger.',
      table: {
        defaultValue: { summary: '8' },
      },
    },
    side: {
      control: 'radio',
      options: ['top', 'right', 'bottom', 'left'],
      description: 'The preferred side of the trigger to render against.',
      table: {
        defaultValue: { summary: 'bottom' },
      },
    },
  },
} satisfies Meta<typeof PopupContainer>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Popup.Root>
      <Popup.Trigger asChild>
        <Button size="md">Open popup</Button>
      </Popup.Trigger>
      <Popup.Container {...args}>
        <Popup.Header>
          <div className="flex items-center justify-between gap-6">
            <Popup.Title>Popup Title</Popup.Title>
            <Popup.Close asChild>
              <IconButton
                aria-label="Close popup"
                icon={IconClose}
                preset="border"
                variant="secondary"
                size="sm"
                className="size-forms-sm shrink-0 p-0"
              />
            </Popup.Close>
          </div>
        </Popup.Header>
        <Popup.Content>
          <Popup.Description>Popup description text</Popup.Description>
        </Popup.Content>
        <Popup.Footer>
          <Popup.Close asChild>
            <Button variant="secondary" preset="border" size="sm">
              Cancel
            </Button>
          </Popup.Close>
          <Popup.Close asChild>
            <Button preset="filled" size="sm">
              Accept
            </Button>
          </Popup.Close>
        </Popup.Footer>
      </Popup.Container>
    </Popup.Root>
  ),
  args: {
    persistent: false,
    align: 'start',
    sideOffset: 8,
    side: 'bottom',
    portalContainer: document.body,
  },
};

export const Persistent: Story = {
  render: (args) => (
    <Popup.Root>
      <Popup.Trigger asChild>
        <Button size="md">Open persistent popup</Button>
      </Popup.Trigger>
      <Popup.Container {...args}>
        <Popup.Header>
          <Popup.Title>Persistent Popup</Popup.Title>
        </Popup.Header>
        <Popup.Content>Try clicking outside or pressing Escape.</Popup.Content>
        <Popup.Footer>
          <Popup.Close asChild>
            <Button preset="filled" size="sm">
              Close
            </Button>
          </Popup.Close>
        </Popup.Footer>
      </Popup.Container>
    </Popup.Root>
  ),
  args: {
    persistent: true,
    align: 'start',
    sideOffset: 8,
    side: 'bottom',
    portalContainer: document.body,
  },
};

export const WithDescription: Story = {
  render: (args) => (
    <Popup.Root>
      <Popup.Trigger asChild>
        <Button size="md">Open popup with description</Button>
      </Popup.Trigger>
      <Popup.Container {...args}>
        <Popup.Header>
          <Popup.Title>Popup Title</Popup.Title>
        </Popup.Header>
        <Popup.Content>
          <Popup.Description>
            This popup has a description. Notice the border between the header and the content.
          </Popup.Description>
        </Popup.Content>
        <Popup.Footer>
          <Popup.Close asChild>
            <Button preset="filled" size="sm">
              Close
            </Button>
          </Popup.Close>
        </Popup.Footer>
      </Popup.Container>
    </Popup.Root>
  ),
  args: {
    persistent: false,
    align: 'start',
    sideOffset: 8,
    side: 'bottom',
    portalContainer: document.body,
  },
};

export const ContentOnly: Story = {
  render: (args) => (
    <Popup.Root>
      <Popup.Trigger asChild>
        <Button size="md">Open popup</Button>
      </Popup.Trigger>
      <Popup.Container {...args}>
        <Popup.Content hasBorder={false}>Simple content without header or footer.</Popup.Content>
      </Popup.Container>
    </Popup.Root>
  ),
  args: {
    persistent: false,
    align: 'start',
    sideOffset: 8,
    side: 'bottom',
    portalContainer: document.body,
  },
};

export const FooterExtension: Story = {
  render: (args) => (
    <Popup.Root>
      <Popup.Trigger asChild>
        <Button size="md">Open popup</Button>
      </Popup.Trigger>
      <Popup.Container {...args}>
        <Popup.Header>
          <Popup.Title>Popup Title</Popup.Title>
        </Popup.Header>
        <Popup.Content>
          <Popup.Description>Content with an extension footer.</Popup.Description>
        </Popup.Content>
        <Popup.Footer variant="extension">
          <Button variant="secondary" preset="border" size="sm">
            Get help
          </Button>
          <Popup.Close asChild>
            <Button preset="filled" size="sm">
              Save
            </Button>
          </Popup.Close>
        </Popup.Footer>
      </Popup.Container>
    </Popup.Root>
  ),
  args: {
    persistent: false,
    align: 'start',
    sideOffset: 8,
    side: 'bottom',
    portalContainer: document.body,
  },
};
