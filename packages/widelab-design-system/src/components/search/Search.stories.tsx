import type { Meta, StoryObj } from '@storybook/react-vite';

import { Search } from './Search';
import type { SearchProps } from './Search.types';

const presets: SearchProps['preset'][] = ['border', 'ghost'];
const sizes: SearchProps['size'][] = ['sm', 'md', 'lg'];
const variants: SearchProps['variant'][] = ['primary', 'danger'];

const meta = {
  title: 'Components/Search',
  tags: ['autodocs'],
  component: Search,
  parameters: {
    controls: { hideNoControlsWarning: true },
    docs: {
      description: {
        story:
          'Search is a TextInput wrapper with a fixed search icon. Supports the same variant, preset, size and clearable props as TextInput.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'radio',
      options: variants,
      description: 'Visual style variant',
      table: { type: { summary: "'primary' | 'danger'" } },
    },
    preset: {
      control: 'radio',
      options: presets,
      description: 'Visual preset',
      table: { type: { summary: "'border' | 'ghost'" }, defaultValue: { summary: 'border' } },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'Size of the input',
      table: { type: { summary: "'sm' | 'md' | 'lg'" }, defaultValue: { summary: 'md' } },
    },
    clearable: {
      control: 'boolean',
      description:
        'Show clear button when input has value (note: with Search composition the clear button is hidden)',
      table: { defaultValue: { summary: 'false' } },
    },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Search>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-60">
      <Search {...args} />
    </div>
  ),
  args: {
    preset: 'border',
    size: 'md',
    variant: 'primary',
    placeholder: 'Search...',
  },
};

export const Clearable = () => (
  <div className="w-60">
    <Search preset="border" size="md" variant="primary" placeholder="Search..." clearable />
  </div>
);

type SearchVariantsGridProps = { variant: SearchProps['variant'] };

const SearchVariantsGrid = ({ variant }: SearchVariantsGridProps) => (
  <div className="flex justify-stretch gap-12">
    {presets.map((preset) => (
      <div key={preset} className="flex flex-col gap-8 p-4">
        <h2 className="typography-label-strong-lg text-center capitalize">{preset}</h2>
        <div className="flex flex-col gap-6">
          {sizes.map((size) => (
            <Search
              key={size}
              variant={variant}
              preset={preset}
              size={size}
              placeholder="Search..."
              className="min-w-48"
            />
          ))}
        </div>
      </div>
    ))}
  </div>
);

export const VariantPrimary = () => <SearchVariantsGrid variant="primary" />;

export const VariantDanger = () => <SearchVariantsGrid variant="danger" />;
