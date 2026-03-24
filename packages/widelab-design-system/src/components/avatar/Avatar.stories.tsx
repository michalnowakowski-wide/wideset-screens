import type { Meta, StoryObj } from '@storybook/react-vite';
import SvgBugReport from 'src/icons/BugReport';

import { Avatar } from './Avatar';
import { AvatarCommonProps } from './Avatar.types';
const sizes: AvatarCommonProps['size'][] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];
const shape: AvatarCommonProps['shape'][] = ['round', 'square'];

const meta = {
  title: 'Components/Avatar',
  tags: ['autodocs'],
  component: Avatar,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
      description: 'The size of the avatar.',
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: "'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'" },
      },
    },
    shape: {
      control: 'radio',
      options: shape,
      description: 'The shape of the avatar.',
      table: {
        defaultValue: { summary: 'round' },
        type: { summary: "'round' | 'square'" },
      },
    },
    status: {
      control: 'radio',
      options: [undefined, 'online', 'offline', 'unavailable'],
      description: 'The status indicator displayed on the avatar.',
      table: {
        defaultValue: { summary: 'undefined' },
        type: { summary: "'online' | 'offline' | 'unavailable'" },
      },
    },
    src: {
      control: 'text',
      description: 'The image source URL for the avatar.',
      table: {
        type: { summary: 'string' },
      },
    },
    initials: {
      control: 'text',
      description: 'The initials to display when no image is provided.',
      table: {
        type: { summary: 'string' },
      },
    },
    Icon: {
      description: 'Custom icon to display in the avatar.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    fallback: {
      description: 'Fallback content to display when the image fails to load.',
      table: {
        type: { summary: 'ReactNode | string' },
      },
    },
    onHover: {
      description: 'Callback fired when the avatar is hovered.',
      table: {
        type: { summary: '(event: PointerEvent<HTMLDivElement>) => void' },
      },
    },
    onClick: {
      description: 'Callback fired when the avatar is clicked.',
      table: {
        type: { summary: '(event: PointerEvent<HTMLDivElement>) => void' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply to the avatar.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Avatar
      src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
      {...args}
    />
  ),
  args: {},
};

export const Variants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Displays all avatar variants (Image, Initials, Icon) across all available sizes with online status.',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-6">
      {/* Image Row */}
      <div className="flex items-center gap-4">
        {sizes.map((size) => (
          <Avatar
            key={`image-${size}`}
            size={size}
            status="online"
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?&w=128&h=128&dpr=2&q=80"
          />
        ))}
      </div>
      {/* Initials Row */}
      <div className="flex items-center gap-4">
        {sizes.map((size) => (
          <Avatar key={`initials-${size}`} size={size} status="online" initials="A" />
        ))}
      </div>
      {/* Icon Row */}
      <div className="flex items-center gap-4">
        {sizes.map((size) => (
          <Avatar key={`icon-${size}`} size={size} status="online" />
        ))}
      </div>
      {/* Square Shape Row */}
      <div className="flex items-center gap-4">
        {sizes.map((size) => (
          <Avatar key={`square-${size}`} size={size} status="online" shape="square" />
        ))}
      </div>
    </div>
  ),
};

export const CustomStyling: Story = {
  render: (args) => (
    <Avatar
      src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
      {...args}
    />
  ),
  args: {
    className: 'border-2 border-black box-border',
  },
};

export const Standalone: Story = {
  render: (args) => <Avatar initials="TS" {...args} />,
};

export const Fallback: Story = {
  render: (args) => (
    <Avatar.Group size="md" {...args}>
      <Avatar
        src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
        fallback={<SvgBugReport />}
      />
      <Avatar
        src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
        fallback="TS"
      />
      <Avatar src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80" />
    </Avatar.Group>
  ),
};

export const Collapse: Story = {
  render: (args) => (
    <Avatar.Group maxCount={4} size="md" onMoreClick={() => alert('Hello more!')} {...args}>
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
      <Avatar initials="DS" />
    </Avatar.Group>
  ),
};

export const Layout: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <p>Row layout</p>
        <Avatar.Group size="md" layout="row">
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
        </Avatar.Group>
      </div>
      <div className="max-w-24">
        <p>Grid layout</p>
        <Avatar.Group size="md" layout="grid">
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
          <Avatar initials="DS" />
        </Avatar.Group>
      </div>
    </div>
  ),
};

export const PropsOverrideContext: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Individual Avatar props override the group context. Here, the last avatar has `size="md"` and `shape="square"` while the group has `size="lg"` and `shape="round"`.',
      },
    },
  },
  render: () => (
    <Avatar.Group size="lg" shape="round">
      <Avatar initials="DS" />
      <Avatar initials="CD" />
      <Avatar initials="AB" size="md" shape="square" />
    </Avatar.Group>
  ),
};
