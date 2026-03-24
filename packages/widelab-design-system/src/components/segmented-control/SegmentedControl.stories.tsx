import { Meta, StoryObj } from '@storybook/react-vite';
import { IconPersonSharp } from 'src/icons';

import { SegmentedControl } from './SegmentedControl';
import { SegmentedControlProps } from './SegmentedControl.types';

const sizes: SegmentedControlProps['size'][] = ['sm', 'md', 'lg'];
const variants: SegmentedControlProps['variant'][] = ['regular', 'fullWidth'];

const meta: Meta<typeof SegmentedControl> = {
  title: 'Components/Segmented Control',
  tags: ['autodocs'],
  component: SegmentedControl,
  argTypes: {
    variant: {
      control: 'radio',
      options: variants,
      description: 'The visual style variant of the segmented control',
      table: {
        type: { summary: "'regular' | 'fullWidth'" },
        defaultValue: { summary: "'regular'" },
      },
    },
    size: {
      control: 'radio',
      options: sizes,
      description: 'The size of the segmented control',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: "'md'" },
      },
    },
    children: {
      description: 'The content of the segmented control',
      table: {
        type: { summary: 'React.ReactNode' },
        defaultValue: { summary: 'undefined' },
      },
    },
    className: {
      description: 'Additional CSS classes',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the entire segmented control',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    defaultValue: {
      control: 'text',
      description: 'Default selected value (uncontrolled)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    value: {
      control: 'text',
      description: 'Selected value (controlled)',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onValueChange: {
      table: {
        disable: true,
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof SegmentedControl>;

export const Default: Story = {
  render: (args: SegmentedControlProps) => (
    <SegmentedControl {...args}>
      <SegmentedControl.Item value="option1">Label</SegmentedControl.Item>
      <SegmentedControl.Item value="option2">Label</SegmentedControl.Item>
    </SegmentedControl>
  ),
  args: {
    variant: 'regular',
    size: 'md',
    defaultValue: 'option1',
  },
};

const sizeLabels: Record<NonNullable<SegmentedControlProps['size']>, string> = {
  sm: 'Small',
  md: 'Medium',
  lg: 'Large',
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex">
        <div className="w-20" />
        <div className="flex gap-16">
          <span className="text-static-subtle typography-label-sm w-36">Label</span>
          <span className="text-static-subtle typography-label-sm w-24">Icon</span>
        </div>
      </div>

      {sizes.map((size) => (
        <div key={size} className="flex items-center">
          <span className="text-static-subtle typography-label-sm w-20">{sizeLabels[size!]}</span>
          <div className="flex items-center gap-16">
            <div className="w-36">
              <SegmentedControl variant="regular" size={size} defaultValue="option1">
                <SegmentedControl.Item value="option1">Label</SegmentedControl.Item>
                <SegmentedControl.Item value="option2">Label</SegmentedControl.Item>
              </SegmentedControl>
            </div>
            <div className="w-24">
              <SegmentedControl variant="regular" size={size} defaultValue="option1">
                <SegmentedControl.Item value="option1" Icon={IconPersonSharp} />
                <SegmentedControl.Item value="option2" Icon={IconPersonSharp} />
              </SegmentedControl>
            </div>
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Layout: Story = {
  render: () => (
    <div className="flex flex-col gap-16">
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-strong-md">Regular</h3>
        <p className="text-static-subtle typography-body-sm mb-2">Auto-width based on content</p>
        <div>
          <SegmentedControl variant="regular" defaultValue="option1">
            <SegmentedControl.Item value="option1">Label</SegmentedControl.Item>
            <SegmentedControl.Item value="option2">Label</SegmentedControl.Item>
          </SegmentedControl>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-strong-md">Full Width</h3>
        <p className="text-static-subtle typography-body-sm mb-2">Expands to fill container</p>
        <div className="w-80">
          <SegmentedControl variant="fullWidth" defaultValue="option1">
            <SegmentedControl.Item value="option1">Label</SegmentedControl.Item>
            <SegmentedControl.Item value="option2">Label</SegmentedControl.Item>
          </SegmentedControl>
        </div>
      </div>
    </div>
  ),
};
