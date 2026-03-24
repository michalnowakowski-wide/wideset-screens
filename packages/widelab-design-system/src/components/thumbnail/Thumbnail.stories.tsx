import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBarChartLine } from 'src/icons';

import { Thumbnail } from './Thumbnail';

const meta = {
  title: 'Helper Components/Thumbnail',
  tags: ['autodocs'],
  component: Thumbnail,
  argTypes: {
    size: {
      control: 'select',
      description: 'Size of the thumbnail',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      table: {
        type: { summary: 'xs | sm | md | lg | xl' },
        defaultValue: { summary: 'md' },
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof Thumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Thumbnail {...args}>
      <Thumbnail.Icon Icon={IconBarChartLine} />
    </Thumbnail>
  ),
  args: {
    size: 'md',
  },
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="xs">
          <Thumbnail.Icon Icon={IconBarChartLine} />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">xs</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="sm">
          <Thumbnail.Icon Icon={IconBarChartLine} />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">sm</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="md">
          <Thumbnail.Icon Icon={IconBarChartLine} />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">md</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="lg">
          <Thumbnail.Icon Icon={IconBarChartLine} />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">lg</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="xl">
          <Thumbnail.Icon Icon={IconBarChartLine} />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">xl</span>
      </div>
    </div>
  ),
};

export const WithImage: Story = {
  render: () => (
    <div className="flex items-center gap-8">
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="xs">
          <Thumbnail.Image
            src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
            alt="Thumbnail xs"
          />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">xs</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="sm">
          <Thumbnail.Image
            src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
            alt="Thumbnail sm"
          />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">sm</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="md">
          <Thumbnail.Image
            src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
            alt="Thumbnail md"
          />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">md</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="lg">
          <Thumbnail.Image
            src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
            alt="Thumbnail lg"
          />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">lg</span>
      </div>
      <div className="flex flex-col items-center gap-4">
        <Thumbnail size="xl">
          <Thumbnail.Image
            src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80"
            alt="Thumbnail xl"
          />
        </Thumbnail>
        <span className="typography-caption-sm text-static-subtle">xl</span>
      </div>
    </div>
  ),
};
