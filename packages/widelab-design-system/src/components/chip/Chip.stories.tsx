import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconCheck, IconClose } from 'src/icons';

import { Chip } from './Chip';
import { ChipProps } from './Chip.types';

const variants: ChipProps['variant'][] = ['primary', 'secondary'];
const sizes: ChipProps['size'][] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components/Chip',
  tags: ['autodocs'],
  component: Chip,
  argTypes: {
    variant: {
      control: 'radio',
      options: variants,
      description: 'Visual style of the chip',
      table: {
        type: { summary: "'primary' | 'secondary'" },
        defaultValue: { summary: 'primary' },
      },
    },
    size: {
      control: 'radio',
      options: sizes,
      description: 'Size of the chip affecting spacing and typography',
      table: {
        type: { summary: "'sm' | 'md' | 'lg'" },
        defaultValue: { summary: 'md' },
      },
    },
    children: {
      control: 'text',
      description: 'Chip content',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the chip',
    },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Label',
    variant: 'primary',
    size: 'md',
  },
};

export const Disabled = () => (
  <div className="flex gap-12">
    <Chip variant="primary" preset="filled" disabled>
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
    <Chip variant="primary" preset="border" disabled>
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
    <Chip variant="secondary" preset="filled" disabled>
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
    <Chip variant="secondary" preset="border" disabled>
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
  </div>
);

export const Variants = () => (
  <div className="inline-flex flex-col gap-12">
    <Chip variant="primary" preset="filled">
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
    <Chip variant="secondary" preset="filled">
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
  </div>
);

export const Presets = () => (
  <div className="inline-flex flex-col gap-12">
    <Chip variant="primary" preset="filled">
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
    <Chip variant="primary" preset="border">
      <Chip.Icon Icon={IconCheck} />
      Label
      <Chip.Icon Icon={IconClose} />
    </Chip>
  </div>
);

export const Sizes = () => (
  <div className="flex gap-12">
    {sizes.map((size) => (
      <div key={size} className="flex flex-col gap-8">
        <Chip key={size} variant="primary" preset="filled" size={size}>
          <Chip.Icon Icon={IconCheck} />
          Label
          <Chip.Icon Icon={IconClose} />
        </Chip>
        <Chip key={size} variant="secondary" preset="filled" size={size}>
          <Chip.Icon Icon={IconCheck} />
          Label
          <Chip.Icon Icon={IconClose} />
        </Chip>
        <Chip key={size} variant="primary" preset="border" size={size}>
          <Chip.Icon Icon={IconCheck} />
          Label
          <Chip.Icon Icon={IconClose} />
        </Chip>
        <Chip key={size} variant="secondary" preset="border" size={size}>
          <Chip.Icon Icon={IconCheck} />
          Label
          <Chip.Icon Icon={IconClose} />
        </Chip>
      </div>
    ))}
  </div>
);
