import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport } from 'src/icons';
import { cn } from 'src/lib/utils';

import { sharedPresetButtonStoryArgTypes } from './Button.stories';
import { ButtonProps } from './Button.types';
import { IconButton } from './IconButton';

const meta = {
  title: 'Components/Button/IconButton',
  tags: ['autodocs'],
  component: IconButton,
  argTypes: {
    ...sharedPresetButtonStoryArgTypes,
    icon: {
      description: 'The icon to display in the button.',
      table: {
        type: { summary: 'ComponentType<SVGProps<SVGSVGElement>>' },
      },
    },
    asChild: {
      control: 'boolean',
      description: 'When true, renders as its child element for custom implementations.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  render: (args) => <IconButton {...args} />,
  args: {
    icon: IconBugReport,
    variant: 'primary',
    preset: 'filled',
    size: 'md',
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
    <div className="flex flex-col gap-8">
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
          <IconButton
            size={size}
            variant={variant}
            preset={preset}
            disabled={disabled}
            icon={IconBugReport}
          />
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

export const AsChild: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <h3 className="typography-label-sm">button inside {`<a/>`}</h3>
      <a href="https://google.pl" onClick={(e) => e.preventDefault()} className="block w-80">
        <IconButton icon={IconBugReport} />
      </a>
    </div>
  ),
};
