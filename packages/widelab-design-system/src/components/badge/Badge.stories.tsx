import type { Meta, StoryObj } from '@storybook/react-vite';
import SvgCheckCircle from 'src/icons/CheckCircle';

import { Badge } from './Badge';
import { BadgeProps } from './Badge.types';

const sizes: BadgeProps['size'][] = ['sm', 'md', 'lg'];
const colors: BadgeProps['color'][] = ['negative', 'notice', 'positive', 'info', 'neutral'];
const emphasisOptions: BadgeProps['emphasis'][] = ['high', 'low'];
const shapeOptions: BadgeProps['shape'][] = ['square', 'round'];

const meta = {
  title: 'Components/Badge',
  tags: ['autodocs'],
  component: Badge,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
      description: 'The size of the badge.',
      table: {
        defaultValue: { summary: 'md' },
        type: { summary: "'sm' | 'md' | 'lg'" },
      },
    },
    emphasis: {
      control: 'radio',
      options: ['low', 'high'],
      description: 'The visual emphasis of the badge.',
      table: {
        defaultValue: { summary: 'low' },
        type: { summary: "'low' | 'high'" },
      },
    },
    color: {
      control: 'select',
      options: colors,
      description: 'The color variant of the badge.',
      table: {
        defaultValue: { summary: 'neutral' },
        type: { summary: "'negative' | 'notice' | 'positive' | 'info' | 'neutral'" },
      },
    },
    shape: {
      control: 'radio',
      options: ['square', 'round'],
      description: 'The shape of the badge.',
      table: {
        defaultValue: { summary: 'square' },
        type: { summary: "'square' | 'round'" },
      },
    },
    children: {
      description: 'The content of the badge.',
      table: {
        type: { summary: 'string | ReactNode' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply to the badge.',
      table: {
        type: { summary: 'string' },
      },
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Badge {...args} />,
  args: {
    children: 'Badge',
    size: 'md',
    color: 'neutral',
    emphasis: 'low',
    shape: 'square',
  },
};

export const AllVariants: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Displays all badge variants across colors, sizes, emphasis levels, and shapes with different content types (Label + Icon, Label only, Icon only).',
      },
    },
  },
  render: () => (
    <div className="flex flex-col gap-16">
      {/* Label + Icon */}
      <div className="flex flex-col gap-6">
        {emphasisOptions.map((emphasis) =>
          shapeOptions.map((shape) => (
            <div key={`${emphasis}-${shape}`} className="flex gap-12">
              {colors.map((color) => (
                <div key={color} className="flex gap-6">
                  {sizes.map((size) => (
                    <Badge key={size} color={color} size={size} emphasis={emphasis} shape={shape}>
                      <Badge.Icon Icon={SvgCheckCircle} />
                      Label
                    </Badge>
                  ))}
                </div>
              ))}
            </div>
          )),
        )}
      </div>

      {/* Label only */}
      <div className="flex flex-col gap-6">
        {emphasisOptions.map((emphasis) =>
          shapeOptions.map((shape) => (
            <div key={`${emphasis}-${shape}`} className="flex gap-12">
              {colors.map((color) => (
                <div key={color} className="flex gap-6">
                  {sizes.map((size) => (
                    <Badge key={size} color={color} size={size} emphasis={emphasis} shape={shape}>
                      Label
                    </Badge>
                  ))}
                </div>
              ))}
            </div>
          )),
        )}
      </div>

      {/* Icon only */}
      <div className="flex flex-col gap-6">
        {emphasisOptions.map((emphasis) =>
          shapeOptions.map((shape) => (
            <div key={`${emphasis}-${shape}`} className="flex gap-12">
              {colors.map((color) => (
                <div key={color} className="flex gap-6">
                  {sizes.map((size) => (
                    <Badge key={size} color={color} size={size} emphasis={emphasis} shape={shape}>
                      <Badge.Icon Icon={SvgCheckCircle} />
                    </Badge>
                  ))}
                </div>
              ))}
            </div>
          )),
        )}
      </div>
    </div>
  ),
};
