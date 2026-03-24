import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  IconArrowDown,
  IconBugReport,
  IconClock,
  IconDownload,
  IconFolder,
  IconInfo,
  IconLogout,
  IconStar,
} from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { IconButton } from '../button/IconButton';
import { ListItem } from '../list-item/ListItem';
import { Switch } from '../switch/Switch';
import { DropdownMenu } from './DropdownMenu';
import type { DropdownMenuContentProps, DropdownMenuProps } from './DropdownMenu.types';

type DropdownMenuStoryArgs = DropdownMenuProps &
  Pick<
    DropdownMenuContentProps,
    'side' | 'align' | 'sideOffset' | 'alignOffset' | 'avoidCollisions'
  >;

const meta = {
  title: 'Components/DropdownMenu',
  tags: ['autodocs'],
  component: DropdownMenu,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    // Root (Radix DropdownMenu.Root)
    open: {
      control: 'boolean',
      description: 'Controlled open state.',
      table: {
        type: { summary: 'boolean' },
        category: 'Root',
      },
    },
    defaultOpen: {
      control: 'boolean',
      description: 'Uncontrolled default open state when component mounts.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
        category: 'Root',
      },
    },
    modal: {
      control: 'boolean',
      description:
        'When true, focus is trapped and scrolling outside is prevented. When false, focus moves with the user (e.g. to the trigger on close).',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
        category: 'Root',
      },
    },
    // Content (Radix DropdownMenu.Content)
    side: {
      control: 'select',
      options: ['top', 'right', 'bottom', 'left'] satisfies DropdownMenuContentProps['side'][],
      description: 'Preferred side of the trigger to render against when open.',
      table: {
        type: { summary: 'top | right | bottom | left' },
        defaultValue: { summary: 'bottom' },
        category: 'Content',
      },
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end'] satisfies DropdownMenuContentProps['align'][],
      description: 'Alignment of the content relative to the trigger.',
      table: {
        type: { summary: 'start | center | end' },
        defaultValue: { summary: 'center' },
        category: 'Content',
      },
    },
    sideOffset: {
      control: { type: 'number', min: 0 },
      description: 'Distance in pixels between the trigger and the content.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '4' },
        category: 'Content',
      },
    },
    alignOffset: {
      control: { type: 'number' },
      description: 'Offset in pixels from the alignment edge.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
        category: 'Content',
      },
    },
    avoidCollisions: {
      control: 'boolean',
      description: 'When true, content stays within the viewport by flipping sides if needed.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
        category: 'Content',
      },
    },
  },
} as Meta<typeof DropdownMenu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: DropdownMenuStoryArgs) => {
    const rootProps: DropdownMenuProps = {
      open: args.open,
      defaultOpen: args.defaultOpen,
      modal: args.modal,
    };

    const contentProps: Pick<
      DropdownMenuContentProps,
      'side' | 'align' | 'sideOffset' | 'alignOffset' | 'avoidCollisions'
    > = {
      side: args.side,
      align: args.align,
      sideOffset: args.sideOffset,
      alignOffset: args.alignOffset,
      avoidCollisions: args.avoidCollisions,
    };

    return (
      <DropdownMenu.Root {...rootProps}>
        <DropdownMenu.Trigger asChild>
          <IconButton icon={IconArrowDown} preset="border" variant="secondary" />
        </DropdownMenu.Trigger>
        <DropdownMenu.Content {...contentProps}>
          <DropdownMenu.Item>
            <ListItem.Prefix>
              <IconDownload className="size-9" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Download</ListItem.Label>
            </ListItem.Content>
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            <ListItem.Prefix>
              <IconBugReport className="size-9" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Bugs</ListItem.Label>
            </ListItem.Content>
          </DropdownMenu.Item>
          <DropdownMenu.Item>
            <ListItem.Prefix>
              <IconInfo className="size-9" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>More Info</ListItem.Label>
            </ListItem.Content>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    );
  },
  args: {
    side: 'bottom',
    align: 'center',
    sideOffset: 4,
    alignOffset: 0,
    avoidCollisions: true,
    modal: true,
  } as Partial<DropdownMenuStoryArgs>,
};

function ComplexDropdownMenuExample() {
  const [enabled, setEnabled] = useState(true);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="rounded-control-md">
        <Avatar
          src="https://images.unsplash.com/photo-1601578485193-074b446d451d?q=80&w=160&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          shape="square"
        />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content className="w-60" side="right" align="end">
        <div className="flex items-center gap-5 px-3">
          <Avatar
            src="https://images.unsplash.com/photo-1601578485193-074b446d451d?q=80&w=160&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            shape="square"
          />
          <div>
            <div className="text-dynamic-text-secondary-default typography-label-strong-sm">
              Sandra Marx
            </div>
            <div className="text-static-text-subtle typography-label-sm">sandra@gmail.com</div>
          </div>
        </div>
        <DropdownMenu.Separator />
        <DropdownMenu.Item onSelect={() => console.log('Integrations Clicked')}>
          <ListItem.Prefix>
            <IconFolder className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>Integrations</ListItem.Label>
          </ListItem.Content>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <ListItem.Prefix>
            <IconClock className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>History</ListItem.Label>
          </ListItem.Content>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          <ListItem.Prefix>
            <IconStar className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>Upgrade to Pro</ListItem.Label>
          </ListItem.Content>
        </DropdownMenu.Item>
        <DropdownMenu.Item
          onSelect={(event) => {
            event.preventDefault();
            setEnabled((prev) => !prev);
          }}
        >
          <ListItem.Prefix>
            <IconInfo className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>Switch Option</ListItem.Label>
          </ListItem.Content>
          <ListItem.Suffix>
            <Switch checked={enabled} />
          </ListItem.Suffix>
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled>
          <ListItem.Prefix>
            <IconBugReport className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>Disabled option</ListItem.Label>
          </ListItem.Content>
        </DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item variant="danger">
          <ListItem.Prefix>
            <IconLogout className="h-6 w-6" />
          </ListItem.Prefix>
          <ListItem.Content>
            <ListItem.Label>Logout</ListItem.Label>
          </ListItem.Content>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}

export const Complex: Story = {
  render: () => <ComplexDropdownMenuExample />,
};
