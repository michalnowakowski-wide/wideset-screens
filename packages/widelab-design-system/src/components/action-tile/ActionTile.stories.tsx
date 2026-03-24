import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport, IconChevronRight } from 'src/icons';

import { ActionTile } from './ActionTile';

const meta = {
  title: 'Components/Tile/ActionTile',
  tags: ['autodocs'],
  component: ActionTile,
  argTypes: {
    title: {
      control: 'text',
      description: 'The title text of the tile',
    },
    description: {
      control: 'text',
      description: 'The description text of the tile',
    },
    style: {
      control: 'radio',
      options: ['border', 'filled'],
      description: 'The visual style of the tile',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the tile is disabled',
    },
    entity: {
      table: { disable: true },
    },
    icon: {
      table: { disable: true },
    },
  },
} satisfies Meta<typeof ActionTile>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-full items-center justify-center">
      <ActionTile {...args} className="w-80" />
    </div>
  ),
  args: {
    title: 'Title',
    description: 'Description',
    entity: IconBugReport,
    icon: IconChevronRight,
    style: 'border',
    disabled: false,
  },
};

export const StyleVariants = () => (
  <div className="flex w-full items-center justify-center gap-20">
    <div className="flex w-80 flex-col gap-4">
      <h3>Border</h3>
      <ActionTile
        title="Title"
        description="Description"
        entity={IconBugReport}
        icon={IconChevronRight}
        onClick={() => alert('clicked')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') alert('clicked');
        }}
      />
    </div>
    <div className="flex w-80 flex-col gap-4">
      <h3>Filled</h3>
      <ActionTile
        style="filled"
        title="Title"
        description="Description"
        entity={IconBugReport}
        icon={IconChevronRight}
        onClick={() => alert('clicked')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') alert('clicked');
        }}
      />
    </div>
  </div>
);

export const Composable = () => (
  <div className="flex w-full items-center justify-center">
    <ActionTile className="w-80">
      <ActionTile.Entity Icon={IconBugReport} />
      <div className="flex-1">
        <ActionTile.Title>Title</ActionTile.Title>
        <ActionTile.Description>Description</ActionTile.Description>
      </div>
      <ActionTile.Icon Icon={IconChevronRight} />
    </ActionTile>
  </div>
);
