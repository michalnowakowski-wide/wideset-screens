import type { Meta, StoryObj } from '@storybook/react-vite';
import { cn } from 'src/lib/utils';

import { sharedButtonStoryArgTypes } from './Button.stories';
import { LinkButtonProps } from './Button.types';
import { LinkButton } from './LinkButton';

const meta = {
  title: 'Components/Button/LinkButton',
  tags: ['autodocs'],
  component: LinkButton,
  argTypes: {
    ...sharedButtonStoryArgTypes,
    children: {
      control: 'text',
      description: 'The content of the button.',
      table: { defaultValue: { summary: 'Link' } },
    },
    asChild: {
      control: 'boolean',
      description: 'When true, renders as its child element for custom implementations.',
      table: { defaultValue: { summary: 'false' }, type: { summary: 'boolean' } },
    },
    size: {
      options: ['sm', 'lg'],
      control: 'radio',
      description: 'The size of the button.',
      table: { defaultValue: { summary: 'sm' } },
    },
  },
} satisfies Meta<typeof LinkButton>;

export default meta;
type Story = StoryObj<typeof LinkButton>;

export const Default: Story = {
  render: (args) => <LinkButton {...args} />,
  args: {
    children: 'Link',
    variant: 'primary',
    size: 'sm',
  },
};

const sizes: LinkButtonProps['size'][] = ['lg', 'sm'];

type LinkButtonVariantsGridProps = {
  variant: LinkButtonProps['variant'];
};

const LinkButtonVariantsGrid = ({ variant }: LinkButtonVariantsGridProps) => {
  const isInverse = variant === 'inverse';

  const renderButtons = (disabled = false) => (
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
          <LinkButton size={size} variant={variant} disabled={disabled}>
            Link
          </LinkButton>
        </div>
      ))}
    </div>
  );

  return (
    <div
      className={cn('flex flex-col gap-8 p-4', {
        'bg-static-inverse-background': isInverse,
      })}
    >
      <div className="flex flex-row gap-8 p-4">
        {renderButtons()}
        {renderButtons(true)}
      </div>
    </div>
  );
};

export const VariantPrimary: Story = {
  render: () => <LinkButtonVariantsGrid variant="primary" />,
};

export const VariantSecondary: Story = {
  render: () => <LinkButtonVariantsGrid variant="secondary" />,
};

export const VariantDanger: Story = {
  render: () => <LinkButtonVariantsGrid variant="danger" />,
};

export const VariantSuccess: Story = {
  render: () => <LinkButtonVariantsGrid variant="success" />,
};

export const VariantInverse: Story = {
  render: () => <LinkButtonVariantsGrid variant="inverse" />,
};

export const WithTruncatedText: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <LinkButton className="w-80">
        <LinkButton.TruncatedText>
          Button with longer text and limited width lorem ipsum
        </LinkButton.TruncatedText>
      </LinkButton>
      <LinkButton className="w-80">
        <LinkButton.TruncatedText>
          Button with longer text and limited width lorem ipsum
        </LinkButton.TruncatedText>
      </LinkButton>
    </div>
  ),
};

export const AsChild: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <LinkButton asChild className="w-fit">
        <a href="https://google.pl" onClick={(e) => e.preventDefault()}>
          Link
        </a>
      </LinkButton>
    </div>
  ),
};
