import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconArrowDown, IconCalendar, IconCopy, IconDownload, IconSearch } from 'src/icons';

import { Button } from '../button/Button';
import { TextInput } from './TextInput';
import { TextInputProps } from './TextInput.types';

const sizes: TextInputProps['size'][] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Form/TextInput',
  tags: ['autodocs'],
  component: TextInput,
  argTypes: {
    variant: {
      control: 'radio',
      description: 'The visual style variant of the text input',
      options: ['primary', 'danger'],
      table: {
        type: { summary: "'primary' | 'danger'" },
        defaultValue: { summary: "'primary'" },
      },
    },
    preset: {
      control: 'radio',
      options: ['border', 'ghost'],
      description: 'The visual preset style of the input',
      table: { defaultValue: { summary: 'border' }, type: { summary: "'border' | 'ghost'" } },
    },
    size: {
      control: 'select',
      options: sizes,
      description: 'The size of the text input',
      table: { defaultValue: { summary: 'md' }, type: { summary: "'sm' | 'md' | 'lg'" } },
    },
    disabled: {
      control: 'boolean',
      description: 'When true, the input is disabled',
      table: { defaultValue: { summary: 'false' } },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input',
    },
    defaultValue: {
      control: 'text',
      description: 'Default value for the input (uncontrolled)',
    },
    value: {
      control: 'text',
      description: 'Controlled value for the input',
    },
    clearable: {
      control: 'boolean',
      description: 'When true, shows a clear button when the input has a value',
      table: { defaultValue: { summary: 'false' } },
    },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-xs">
      <TextInput {...args} />
    </div>
  ),
  args: {
    variant: 'primary',
    preset: 'border',
    size: 'md',
    placeholder: 'Input...',
  },
};

export const Clearable = () => (
  <div className="max-w-xs">
    <TextInput preset="border" size="md" variant="primary" placeholder="Search..." clearable />
  </div>
);

type TextInputVariantsGridProps = {
  variant: TextInputProps['variant'];
};

const TextInputVariantsGrid = ({ variant }: TextInputVariantsGridProps) => {
  const presets: TextInputProps['preset'][] = ['border', 'ghost'];
  const sizes: TextInputProps['size'][] = ['sm', 'md', 'lg'];

  const renderInputs = (preset: TextInputProps['preset'], disabled = false) => (
    <div className="flex flex-col gap-6">
      <h3 className="typography-label-sm text-dynamic-primary-disabled text-center capitalize">
        {disabled ? 'Disabled' : 'Default'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <TextInput
            size={size}
            variant={variant}
            preset={preset}
            disabled={disabled}
            placeholder="Placeholder"
          />
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex justify-stretch gap-12">
      {presets.map((preset) => (
        <div key={preset} className="flex flex-col gap-8 p-4">
          <h2 className="typography-label-strong-lg text-center capitalize">{preset}</h2>
          <div className="flex flex-row gap-8 p-4">
            {renderInputs(preset)}
            {renderInputs(preset, true)}
          </div>
        </div>
      ))}
    </div>
  );
};

export const VariantPrimary: Story = {
  render: () => <TextInputVariantsGrid variant="primary" />,
};

export const VariantDanger: Story = {
  render: () => <TextInputVariantsGrid variant="danger" />,
};

export const PrefixesAndSuffixes: Story = {
  render: () => (
    <div className="flex max-w-4xl gap-8">
      <div className="flex flex-1 flex-col gap-4">
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Prefix" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Suffix" />
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Inner Prefix" />
        </TextInput>

        <TextInput>
          <TextInput.Prefix inner>
            <TextInput.Button>
              Action
              <Button.Icon Icon={IconArrowDown} />
            </TextInput.Button>
          </TextInput.Prefix>
          <TextInput.Input placeholder="Inner Prefix with Button" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Inner Suffix" />
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconCalendar} />
          </TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconCopy} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Two Inner Prefixes" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Two Inner Suffixes" />
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconCopy} />
          </TextInput.Suffix>
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconDownload} />
          </TextInput.Suffix>
        </TextInput>
      </div>

      <div className="flex flex-1 flex-col gap-4">
        <TextInput>
          <TextInput.Prefix>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Prefix with Icon" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Suffix with IconButton" />
          <TextInput.Suffix>
            <TextInput.IconButton
              icon={IconCopy}
              onClick={() => {
                console.log('copy clicked');
              }}
            />
          </TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix>
            <TextInput.Button>
              Categories
              <Button.Icon Icon={IconArrowDown} />
            </TextInput.Button>
          </TextInput.Prefix>
          <TextInput.Input placeholder="Prefix with Button" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Suffix with Button" />
          <TextInput.Suffix>
            <TextInput.Button>
              Action
              <Button.Icon Icon={IconArrowDown} />
            </TextInput.Button>
          </TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Prefix and Suffix" />
          <TextInput.Suffix>USD</TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Inner Prefix and Suffix" />
          <TextInput.Suffix inner>
            <TextInput.IconButton
              icon={IconCopy}
              onClick={() => {
                console.log('copy clicked');
              }}
            />
          </TextInput.Suffix>
        </TextInput>

        <TextInput>
          <TextInput.Prefix>https://</TextInput.Prefix>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Prefix + Inner Prefix" />
        </TextInput>

        <TextInput>
          <TextInput.Input placeholder="Suffix + Inner Suffix" />
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconCopy} />
          </TextInput.Suffix>
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>
      </div>
    </div>
  ),
};
