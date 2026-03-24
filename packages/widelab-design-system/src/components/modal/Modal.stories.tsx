import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ComponentPropsWithoutRef } from 'react';
import { IconClose } from 'src/icons';
import { useArgs } from 'storybook/preview-api';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { Modal } from './Modal';
import type { ModalContainerProps } from './Modal.types';

const sizes = ['md', 'lg'] as const;

type ModalStoryArgs = Pick<ComponentPropsWithoutRef<typeof Modal.Root>, 'open' | 'onOpenChange'> &
  ModalContainerProps;

const meta = {
  title: 'Components/Modal/Modal',
  tags: ['autodocs'],
  component: Modal.Root,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
      description: 'The size of the modal defines the max width of the modal container.',
      table: {
        defaultValue: { summary: 'md' },
      },
    },
    persistent: {
      control: 'boolean',
      description: 'Prevents closing the modal by outside click and Escape key.',
      table: {
        defaultValue: { summary: 'false' },
      },
    },
    restrictMaxHeight: {
      control: 'boolean',
      description: 'Limits modal container max height to viewport height.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    autoFocusOnOpen: {
      control: 'boolean',
      description: 'Focuses into modal after opening.',
      table: {
        defaultValue: { summary: 'true' },
      },
    },
    open: {
      control: 'boolean',
      description: 'Controls the modal open state. This prop is passed to Modal.Root.',
      table: {
        type: { summary: 'boolean' },
      },
    },
    onOpenChange: {
      action: 'openChanged',
      description:
        'Called when the modal open state changes. This callback is passed to Modal.Root.',
      table: {
        type: { summary: '(open: boolean) => void' },
      },
    },
  },
} satisfies Meta<ModalStoryArgs>;
export default meta;

type Story = StoryObj<ModalStoryArgs>;

export const Default: Story = {
  render: (args) => {
    // useArgs must run in the story render context itself, not in an extracted child component or it will break Storybook's args handling
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [{ open }, updateArgs] = useArgs<ModalStoryArgs>();
    const { onOpenChange, ...containerArgs } = args;

    const handleOpenChange = (nextOpen: boolean) => {
      updateArgs({ open: nextOpen });
      onOpenChange?.(nextOpen);
    };

    return (
      <Modal.Root open={open} onOpenChange={handleOpenChange}>
        <Modal.Trigger asChild>
          <Button size="md">Open modal</Button>
        </Modal.Trigger>
        <Modal.Container {...containerArgs}>
          <Modal.Header>
            <div className="flex items-start justify-between gap-6">
              <div>
                <Modal.Title>Modal Title</Modal.Title>
                <Modal.Description>Modal Description</Modal.Description>
              </div>
              <Modal.Close asChild>
                <IconButton
                  aria-label="Close modal"
                  icon={IconClose}
                  preset="border"
                  variant="secondary"
                  size="sm"
                  className="size-forms-sm shrink-0 p-0"
                />
              </Modal.Close>
            </div>
          </Modal.Header>
          <Modal.Content>Content here</Modal.Content>
          <Modal.Footer>
            <Modal.Close asChild>
              <Button variant="secondary" preset="border">
                Cancel
              </Button>
            </Modal.Close>
            <Modal.Close asChild>
              <Button preset="filled">Accept</Button>
            </Modal.Close>
          </Modal.Footer>
        </Modal.Container>
      </Modal.Root>
    );
  },
  args: {
    open: false,
    size: 'md',
    persistent: false,
    restrictMaxHeight: true,
    autoFocusOnOpen: true,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-6">
      {sizes.map((size) => (
        <Modal.Root key={size}>
          <Modal.Trigger asChild>
            <Button size="md">Open {size}</Button>
          </Modal.Trigger>
          <Modal.Container size={size}>
            <Modal.Header>
              <Modal.Title>{size.toUpperCase()} Modal</Modal.Title>
              <Modal.Description>Modal Description</Modal.Description>
            </Modal.Header>
            <Modal.Content>Content for {size} modal</Modal.Content>
            <Modal.Footer>
              <Modal.Close asChild>
                <Button preset="filled">Confirm</Button>
              </Modal.Close>
            </Modal.Footer>
          </Modal.Container>
        </Modal.Root>
      ))}
    </div>
  ),
};

export const Persistent: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger asChild>
        <Button size="md">Open persistent modal</Button>
      </Modal.Trigger>
      <Modal.Container persistent>
        <Modal.Header>
          <Modal.Title>Persistent Modal</Modal.Title>
          <Modal.Description>
            This modal can be closed only through explicit close actions.
          </Modal.Description>
        </Modal.Header>
        <Modal.Content>Try clicking outside or pressing Escape.</Modal.Content>
        <Modal.Footer>
          <Modal.Close asChild>
            <Button preset="filled">Close</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Container>
    </Modal.Root>
  ),
};

export const FooterExtension: Story = {
  render: () => (
    <Modal.Root>
      <Modal.Trigger asChild>
        <Button size="md">Open footer extension</Button>
      </Modal.Trigger>
      <Modal.Container>
        <Modal.Header>
          <Modal.Title>Extension Footer</Modal.Title>
          <Modal.Description>
            Example of Modal.Footer with variant set to extension.
          </Modal.Description>
        </Modal.Header>
        <Modal.Content>Content here</Modal.Content>
        <Modal.Footer variant="extension">
          <Modal.Close asChild>
            <Button variant="secondary" preset="border">
              Secondary action
            </Button>
          </Modal.Close>
          <Modal.Close asChild>
            <Button preset="filled">Primary action</Button>
          </Modal.Close>
        </Modal.Footer>
      </Modal.Container>
    </Modal.Root>
  ),
};
