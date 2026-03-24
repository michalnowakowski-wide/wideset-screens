import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconBugReport, IconClose, IconFlashlightFill } from 'src/icons';

import { Button } from '../button/Button';
import { Tag } from './Tag';
import { TagProps } from './Tag.types';

const colors: TagProps['color'][] = [
  'brand',
  'red',
  'pink',
  'violet',
  'purple',
  'indigo',
  'blue',
  'cyan',
  'teal',
  'green',
  'lime',
  'yellow',
  'orange',
];
const sizes: TagProps['size'][] = ['sm', 'md', 'lg'];
const presets: TagProps['preset'][] = ['filled', 'border'];

const meta = {
  title: 'Components/Tag',
  tags: ['autodocs'],
  component: Tag,
  argTypes: {
    color: {
      control: 'select',
      options: colors,
      description: 'Tag color variant',
      table: {
        type: {
          summary: colors.map((color) => `'${color}'`).join(' | '),
        },
        defaultValue: { summary: 'brand' },
      },
    },
    preset: {
      control: 'radio',
      options: presets,
      description: 'Visual preset style of the tag',
      table: {
        type: { summary: "'filled' | 'border'" },
        defaultValue: { summary: 'filled' },
      },
    },
    size: {
      control: 'radio',
      options: sizes,
      description: 'Size of the tag affecting spacing and typography',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    rounded: {
      control: 'boolean',
      description: 'Whether the tag has fully rounded corners',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    iconOnly: {
      control: 'boolean',
      description: 'Whether the tag is only an icon',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      control: 'text',
      description: 'Tag content',
    },
  },
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Label',
    color: 'brand',
    preset: 'filled',
    size: 'md',
    rounded: false,
    truncate: false,
  },
};

export const AllSizes = () => (
  <div className="flex flex-col gap-8">
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Tag key={size} size={size} preset="filled">
          size {size}
        </Tag>
      ))}
    </div>
    <div className="flex items-center gap-4">
      {sizes.map((size) => (
        <Tag key={size} size={size} preset="border">
          size {size}
        </Tag>
      ))}
    </div>
  </div>
);

export const WithIcons = () => (
  <div className="flex flex-col gap-16">
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        {sizes.map((size) => (
          <Tag key={size} size={size} preset="filled">
            <Tag.Icon Icon={IconFlashlightFill} />
            Label
          </Tag>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {sizes.map((size) => (
          <Tag key={size} size={size} preset="border">
            <Tag.Icon Icon={IconFlashlightFill} />
            Label
          </Tag>
        ))}
      </div>
    </div>
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        {sizes.map((size) => (
          <Tag key={size} size={size} preset="filled" iconOnly>
            <Tag.Icon Icon={IconFlashlightFill} />
          </Tag>
        ))}
      </div>
      <div className="flex flex-wrap gap-4">
        {sizes.map((size) => (
          <Tag key={size} size={size} preset="border" iconOnly>
            <Tag.Icon Icon={IconFlashlightFill} />
          </Tag>
        ))}
      </div>
    </div>
  </div>
);

export const WithDeleteButton = () => {
  const [tags, setTags] = useState({
    sm: true,
    md: true,
    lg: true,
  });

  const handleDelete = (size: 'sm' | 'md' | 'lg') =>
    setTags((prev) => ({ ...prev, [size]: false }));

  const handleReset = () => setTags({ sm: true, md: true, lg: true });

  const areAllTagsDeleted = !tags.sm && !tags.md && !tags.lg;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        {tags.sm && (
          <Tag size="sm">
            Small Tag
            <Tag.IconButton onClick={() => handleDelete('sm')} Icon={IconClose} />
          </Tag>
        )}
        {tags.md && (
          <Tag size="md">
            Medium Tag
            <Tag.IconButton onClick={() => handleDelete('md')} Icon={IconClose} />
          </Tag>
        )}
        {tags.lg && (
          <Tag size="lg">
            Large Tag
            <Tag.IconButton onClick={() => handleDelete('lg')} Icon={IconClose} />
          </Tag>
        )}
      </div>
      {areAllTagsDeleted && (
        <Button size="sm" onClick={handleReset}>
          Reset all Tags
        </Button>
      )}
    </div>
  );
};

export const WithIconButton = () => (
  <Tag>
    Tag
    <Tag.IconButton Icon={IconBugReport} />
  </Tag>
);

export const AllColors = () => (
  <div className="flex flex-col flex-wrap gap-8">
    {colors.map((color) => (
      <div key={color} className="flex flex-col gap-4">
        {[false, true].map((rounded) => (
          <div key={`rounded-${rounded}`} className="flex flex-row gap-2">
            <Tag color={color} preset="filled" size="lg" rounded={rounded}>
              {color} filled
            </Tag>
            <Tag color={color} preset="filled" size="lg" rounded={rounded}>
              <Tag.Icon Icon={IconFlashlightFill} />
              {color} filled
            </Tag>
            <Tag color={color} preset="filled" size="lg" rounded={rounded} iconOnly>
              <Tag.Icon Icon={IconFlashlightFill} />
            </Tag>
            <Tag color={color} preset="border" size="lg" rounded={rounded}>
              {color} border
            </Tag>
            <Tag color={color} preset="border" size="lg" rounded={rounded}>
              <Tag.Icon Icon={IconFlashlightFill} />
              {color} border
            </Tag>
            <Tag color={color} preset="border" size="lg" rounded={rounded} iconOnly>
              <Tag.Icon Icon={IconFlashlightFill} />
            </Tag>
          </div>
        ))}
      </div>
    ))}
  </div>
);

export const TruncatedLongLabel: Story = {
  render: (args) => (
    <div className="w-48 space-y-4">
      <Tag {...args}>Not truncated - this text should be fully visible</Tag>
      <Tag {...args} truncate={true}>
        Truncated - this text should be truncated
      </Tag>
    </div>
  ),
  args: {
    color: 'brand',
    preset: 'filled',
    size: 'md',
  },
};
