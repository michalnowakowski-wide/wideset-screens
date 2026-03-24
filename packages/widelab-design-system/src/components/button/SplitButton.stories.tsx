import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconArrowDown, IconBugReport } from 'src/icons';
import { cn } from 'src/lib/utils';

import { sharedPresetButtonStoryArgTypes } from './Button.stories';
import { SplitButtonProps } from './Button.types';
import { SplitButton } from './SplitButton';

const meta = {
  title: 'Components/Button/SplitButton',
  tags: ['autodocs'],
  component: SplitButton,
  argTypes: {
    ...sharedPresetButtonStoryArgTypes,
    preset: {
      options: ['filled', 'border'],
      control: 'radio',
      description:
        'The visual preset style of the button. Controls the background, border, and text appearance.',
      table: { defaultValue: { summary: 'filled' } },
    },
    children: {
      control: 'text',
      description: 'The content of the button.',
      table: { defaultValue: { summary: 'Button' }, type: { summary: 'string | ReactNode' } },
    },
    icon: {
      description: 'The icon to display in the button.',
      table: {
        type: { summary: 'ComponentType<SVGProps<SVGSVGElement>>' },
      },
    },
  },
} satisfies Meta<typeof SplitButton>;

export default meta;
type Story = StoryObj<typeof SplitButton>;

export const Default: Story = {
  render: (args) => <SplitButton {...args} />,
  args: {
    children: 'Button',
    variant: 'primary',
    preset: 'filled',
    size: 'md',
    type: 'button',
    icon: IconArrowDown,
  },
};

const presets: SplitButtonProps['preset'][] = ['filled', 'border'];
const sizes: SplitButtonProps['size'][] = ['lg', 'md', 'sm', 'xs'];

type ButtonVariantsGridProps = {
  variant: SplitButtonProps['variant'];
};

const ButtonVariantsGrid = ({ variant }: ButtonVariantsGridProps) => {
  const isInverse = variant === 'inverse';

  const renderButtons = (preset: SplitButtonProps['preset'], disabled = false) => (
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
          <SplitButton
            size={size}
            variant={variant}
            preset={preset}
            disabled={disabled}
            icon={IconArrowDown}
          >
            Button
          </SplitButton>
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
    <SplitButton {...args} icon={IconArrowDown}>
      <SplitButton.Icon Icon={IconBugReport} />
      <SplitButton.TruncatedText>Button</SplitButton.TruncatedText>
    </SplitButton>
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
        <SplitButton className="w-80" icon={IconArrowDown}>
          <SplitButton.TruncatedText>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </SplitButton.TruncatedText>
        </SplitButton>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="typography-label-sm">Icon + Text</h3>
        <SplitButton className="w-80" icon={IconArrowDown}>
          <SplitButton.Icon Icon={IconBugReport} />
          <SplitButton.TruncatedText>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua
          </SplitButton.TruncatedText>
        </SplitButton>
      </div>
    </div>
  ),
};
