import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Button } from './Button';
import { ButtonProps } from './Button.types';

export const sharedButtonStoryArgTypes = {
  variant: {
    options: ['primary', 'secondary', 'danger', 'success', 'inverse'],
    control: 'radio',
    description:
      'The visual style variant of the button. Determines the color scheme and semantic meaning.',
    table: { defaultValue: { summary: 'primary' } },
  },
  disabled: {
    control: 'boolean',
    description: 'When true, the button is disabled.',
    table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
  },
} as const;

export const sharedPresetButtonStoryArgTypes = {
  ...sharedButtonStoryArgTypes,
  preset: {
    options: ['filled', 'border', 'ghost'],
    control: 'radio',
    description:
      'The visual preset style of the button. Controls the background, border, and text appearance.',
    table: { defaultValue: { summary: 'filled' } },
  },
  size: {
    options: ['xs', 'sm', 'md', 'lg'],
    control: 'radio',
    description: 'The size of the button.',
    table: { defaultValue: { summary: 'md' } },
  },
  type: {
    options: ['button', 'submit', 'reset'],
    control: 'radio',
    description: 'The type of the button.',
    table: {
      defaultValue: { summary: 'button' },
      type: { summary: "'button' | 'submit' | 'reset'" },
    },
  },
} as const;

const meta = {
  title: 'Components/Button/Button',
  tags: ['autodocs'],
  component: Button,
  excludeStories: /.*ArgTypes$/,
  argTypes: {
    ...sharedPresetButtonStoryArgTypes,
    children: {
      control: 'text',
      description: 'The content of the button.',
      table: { defaultValue: { summary: 'Button' }, type: { summary: 'string | ReactNode' } },
    },
    asChild: {
      control: 'boolean',
      description: 'When true, renders as its child element for custom implementations.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {
  render: (args) => <Button {...args} />,
  args: {
    children: 'Save',
    variant: 'primary',
    preset: 'filled',
    size: 'md',
    type: 'button',
  },
};

const presets: ButtonProps['preset'][] = ['filled', 'border', 'ghost'];
const sizes: ButtonProps['size'][] = ['lg', 'md', 'sm', 'xs'];

type ButtonVariantsGridProps = {
  variant: ButtonProps['variant'];
};

const ButtonVariantsGrid = ({ variant }: ButtonVariantsGridProps) => {
  const isInverse = variant === 'inverse';

  const renderButtons = (preset: ButtonProps['preset'], disabled = false) => (
    <div className="flex flex-col gap-6">
      <h3
        className={cn('typography-label-sm text-center capitalize', {
          'text-static-inverse-strong': isInverse,
          'text-dynamic-primary-disabled': disabled,
        })}
      >
        {disabled ? 'Disabled' : 'Default'}
      </h3>
      {sizes.map((size) => (
        <div key={size} className="flex justify-center">
          <Button size={size} variant={variant} preset={preset} disabled={disabled}>
            Save
          </Button>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex justify-stretch gap-12">
      {presets.map((preset) => (
        <div
          key={preset}
          className={cn('flex flex-col gap-8 p-4', {
            'bg-static-inverse-background': isInverse,
          })}
        >
          <h2
            className={cn('typography-label-strong-lg text-center capitalize', {
              'text-static-inverse-strong': isInverse,
            })}
          >
            {preset}
          </h2>
          <div className="flex flex-row gap-8 p-4">
            {renderButtons(preset)}
            {renderButtons(preset, true)}
          </div>
        </div>
      ))}
    </div>
  );
};

export const VariantPrimary: Story = {
  render: () => <ButtonVariantsGrid variant="primary" />,
};

export const VariantSecondary: Story = {
  render: () => <ButtonVariantsGrid variant="secondary" />,
};

export const VariantDanger: Story = {
  render: () => <ButtonVariantsGrid variant="danger" />,
};

export const VariantSuccess: Story = {
  render: () => <ButtonVariantsGrid variant="success" />,
};

export const VariantInverse: Story = {
  render: () => <ButtonVariantsGrid variant="inverse" />,
};

export const WithIconInside: Story = {
  render: (args) => (
    <Button {...args}>
      <Button.Icon Icon={IconBugReport} />
      <Button.TruncatedText>Save Changes</Button.TruncatedText>
    </Button>
  ),
  args: {
    variant: 'success',
    preset: 'border',
    size: 'md',
  },
};

export const WithTruncatedText: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <h3 className="typography-label-sm">Text only</h3>
        <Button className="w-80">
          <Button.TruncatedText>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </Button.TruncatedText>
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="typography-label-sm">Icon + Text</h3>
        <Button className="w-80">
          <Button.Icon Icon={IconBugReport} />
          <Button.TruncatedText>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </Button.TruncatedText>
        </Button>
      </div>
    </div>
  ),
};

export const AsChild: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="typography-label-sm">asChild with {`<a/>`} inside</h3>
      <Button asChild className="w-80">
        <a href="https://google.pl" onClick={(e) => e.preventDefault()}>
          Learn More
        </a>
      </Button>
      <h3 className="typography-label-sm">button inside {`<a/>`}</h3>
      <a href="https://google.pl" onClick={(e) => e.preventDefault()} className="block w-80">
        <Button className="w-full">Submit</Button>
      </a>
    </div>
  ),
};

export const WithMultipleLines: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-sm">Single line (for comparison)</h3>
        <Button variant="primary" preset="filled" size="md">
          Save Changes
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-sm">Two lines</h3>
        <Button variant="primary" preset="filled" size="md" className="max-w-30">
          Save and continue editing
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-sm">Three lines</h3>
        <Button variant="primary" preset="filled" size="md" className="max-w-25">
          Save all changes and publish
        </Button>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-sm">Different sizes with multiple lines</h3>
        <div className="flex flex-row gap-4">
          <Button variant="secondary" preset="filled" size="sm" className="max-w-30">
            Cancel and discard all changes
          </Button>
          <Button variant="danger" preset="filled" size="md" className="max-w-30">
            Delete permanently
          </Button>
          <Button variant="success" preset="filled" size="lg" className="max-w-30">
            Confirm and submit
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="typography-label-sm">With icon and multiple lines</h3>
        <Button variant="primary" preset="filled" size="md" className="max-w-30 text-left">
          <Button.Icon Icon={IconBugReport} />
          Report issue and send feedback
        </Button>
      </div>
    </div>
  ),
};
