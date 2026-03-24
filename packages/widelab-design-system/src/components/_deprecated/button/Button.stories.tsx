import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components (Deprecated)/Button',
  tags: ['autodocs'],
  component: Button,
  argTypes: {
    variant: {
      options: ['primary', 'secondary', 'danger', 'inverse'],
      control: 'radio',
    },
    preset: {
      options: ['filled', 'border', 'ghost', 'link'],
      control: 'radio',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  render: (args) => (
    <Button {...args}>
      <Button.Icon Icon={IconBugReport} />
      <Button.TruncatedText>Button</Button.TruncatedText>
    </Button>
  ),
  args: {
    children: 'Button',
  },
};

const presets: ButtonProps['preset'][] = ['filled', 'border', 'ghost', 'link'];
const variants: ButtonProps['variant'][] = ['primary', 'secondary', 'danger', 'inverse'];
const sizes: ButtonProps['size'][] = ['sm', 'md', 'lg'];

export const AllVariants = {
  render: () => (
    <div>
      <div className="flex gap-12">
        {sizes.map((size) => (
          <div key={size} className="flex gap-4">
            {variants.map((variant) => (
              <div
                className={cn('flex flex-col gap-8 py-2', {
                  'bg-neutral-1150 px-2': variant === 'inverse',
                })}
                key={variant}
              >
                {presets.map((preset) => (
                  <div key={preset} className="flex flex-col gap-2">
                    <div className="flex h-12 justify-center">
                      <Button size={size} variant={variant} preset={preset}>
                        Button
                      </Button>
                    </div>
                    <div className="flex h-12 justify-center">
                      <Button size={size} variant={variant} preset={preset} disabled>
                        Button
                      </Button>
                    </div>
                    <div className="flex h-12 justify-center">
                      <Button size={size} variant={variant} preset={preset}>
                        <Button.Icon Icon={IconBugReport} />
                        Button
                      </Button>
                    </div>
                    <div className="flex h-12 justify-center">
                      <Button size={size} variant={variant} preset={preset}>
                        Button
                        <Button.Icon Icon={IconBugReport} />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex">
        <div className="rounded-container-small border-neutral-150 mt-10 border bg-neutral-100 p-4">
          <div className="typography-label-md">More cases:</div>

          <div className="mt-2 flex gap-4">
            <Button className="w-80">
              <Button.TruncatedText>
                Button with longer text and limited width lorem ipsum
              </Button.TruncatedText>
            </Button>
            <Button className="w-80">
              <Button.Icon Icon={IconBugReport} />
              <Button.TruncatedText>
                Button with longer text, icon and limited width lorem ipsum
              </Button.TruncatedText>
            </Button>
          </div>
          <div className="mt-2 flex gap-4">
            <Button asChild>
              <a href="https://google.pl">{`<a/>`} used asChild</a>
            </Button>
            <a href="https://google.pl">
              <Button>Alternative option to use as {`<a/>`}</Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  ),
};
