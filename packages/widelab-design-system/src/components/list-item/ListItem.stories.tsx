import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconArrowRight, IconDownload } from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Checkbox } from '../checkbox/Checkbox';
import { Switch } from '../switch/Switch';
import { ListItem } from './ListItem';
import type { ListItemProps } from './ListItem.types';

type ListItemStoryArgs = ListItemProps & {
  label?: string;
  description?: string;
  showPrefix?: boolean;
  showSuffix?: boolean;
};

const meta = {
  title: 'Helper Components/ListItem',
  tags: ['autodocs'],
  component: ListItem,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'danger'],
      description: 'Visual style variant.',
      table: {
        type: { summary: 'primary | danger' },
        defaultValue: { summary: 'primary' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the item and applies disabled styling.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    'data-state': {
      control: 'select',
      options: ['checked', 'unchecked'],
      description: 'Selection state (e.g. for Select option). Shows check icon when checked.',
      table: {
        type: { summary: 'checked | unchecked' },
        defaultValue: { summary: 'unchecked' },
      },
    },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Used within DropdownMenu, Select, MultiSelect and Combobox to keep styling consistent.',
      },
    },
  },
} as Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: ListItemStoryArgs) => (
    <div className="w-80">
      <ListItem {...args}>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
      </ListItem>
    </div>
  ),
  args: {
    variant: 'primary',
    disabled: false,
  } as Partial<ListItemStoryArgs>,
};

export const AllVariants: Story = {
  render: () => (
    <div className="w-80">
      <ListItem onClick={() => console.log('clicked')}>
        <ListItem.Label>Label</ListItem.Label>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label that is longer than one line will be truncated</ListItem.Label>
          <ListItem.Description>
            The same trancation will be applied on description
          </ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Avatar size="xs" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Avatar size="xs" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>Suffix</ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Checkbox />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          Suffix
          <IconArrowRight />
        </ListItem.Suffix>
      </ListItem>

      <ListItem variant="danger">
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Dangerous Label</ListItem.Label>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem variant="primary" data-state="checked">
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Selected Primary Item</ListItem.Label>
          <ListItem.Description>This is a selected primary item</ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem variant="danger" data-state="checked">
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Selected Danger Item</ListItem.Label>
          <ListItem.Description>This is a selected danger item</ListItem.Description>
        </ListItem.Content>
      </ListItem>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'All common ListItem compositions in one place.',
      },
    },
  },
};
