import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconClose, IconDownload } from 'src/icons';

import { Dropdown } from '../_deprecated/Dropdown';
import { ListItem } from '../_deprecated/ListItem';
import { Button } from '../button/Button';
import { MultiSelect } from '../multi-select/MultiSelect';
import { ActionBar } from './ActionBar';

const meta = {
  title: 'Components/ActionBar',
  tags: ['autodocs'],
  component: ActionBar,
  argTypes: {
    children: {
      control: 'text',
      description: 'Text content as children (simple example)',
      table: {
        type: { summary: 'string | React.ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof ActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

const MockedActionBarContent = () => (
  <>
    <div className="flex items-center gap-9">
      <Button preset="border" variant="secondary" size="sm">
        <Button.Icon Icon={IconClose} />
      </Button>
      <MultiSelect
        size="sm"
        preset="ghost"
        options={[
          { value: 'item1', label: 'Item 1' },
          { value: 'item2', label: 'Item 2' },
          { value: 'item3', label: 'Item 3' },
        ]}
        placeholder="Select"
        className="min-w-[120px]"
      />
    </div>
    <div className="flex items-center gap-9">
      <Button preset="border" variant="secondary" size="sm">
        <Button.Icon Icon={IconDownload} /> {/* TODO: Add proper icon from figma */}
        Export
      </Button>
      <Button preset="border" variant="secondary" size="sm">
        <Button.Icon Icon={IconDownload} />
        Download
      </Button>
      <Button preset="border" variant="danger" size="sm">
        Delete
      </Button>
      <Dropdown>
        <Dropdown.Trigger asChild>
          <Button preset="border" variant="secondary" size="sm">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="3" cy="8" r="1.5" />
              <circle cx="8" cy="8" r="1.5" />
              <circle cx="13" cy="8" r="1.5" />
            </svg>
          </Button>
        </Dropdown.Trigger>
        <Dropdown.Content>
          <Dropdown.Item>
            <ListItem.Content>
              <ListItem.Label>More options</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item>
            <ListItem.Content>
              <ListItem.Label>Settings</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  </>
);

export const Default: Story = {
  render: (args) => (
    <div className="h-30 overflow-y-auto">
      <ActionBar className={`${args.className || ''}`}>
        {args.children || <MockedActionBarContent />}
      </ActionBar>
    </div>
  ),
  args: { children: '' },
};
