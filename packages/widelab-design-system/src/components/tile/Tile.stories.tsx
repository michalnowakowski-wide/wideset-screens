import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconBugReport } from 'src/icons';

import { Switch } from '../switch/Switch';
import { Tile } from './Tile';

const meta = {
  title: 'Components/Tile/Tile',
  tags: ['autodocs'],
  component: Tile,
  argTypes: {
    title: {
      control: 'text',
      description: 'The title text of the tile',
    },
    description: {
      control: 'text',
      description: 'The description text of the tile',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the tile is disabled',
    },
    selected: {
      control: 'boolean',
      description: 'Whether the tile is selected',
    },
    icon: {
      table: { disable: true },
    },
  },
} satisfies Meta<typeof Tile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Tile {...args} className="w-80" />,
  args: {
    title: 'Title',
    description: 'Description',
    icon: IconBugReport,
    disabled: false,
    selected: false,
  },
};

export const WithAction = () => {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex w-full items-center justify-center">
      <Tile
        title="Title"
        description="Description"
        className="w-80"
        onClick={() => setChecked(!checked)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') setChecked(!checked);
        }}
        selected={checked}
      >
        <Switch checked={checked} onCheckedChange={setChecked} />
      </Tile>
    </div>
  );
};

export const Composable = () => (
  <div className="flex w-full items-center justify-center">
    <Tile className="w-80">
      <Tile.Icon Icon={IconBugReport} />
      <div className="flex-1">
        <Tile.Title>Title</Tile.Title>
        <Tile.Description>Description</Tile.Description>
      </div>
    </Tile>
  </div>
);
