import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconButton, IconButtonProps } from './IconButton';

const meta = {
  title: 'Components (Deprecated)/IconButton',
  component: IconButton,
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  render: (args) => <IconButton {...args} />,
  args: {
    Icon: IconBugReport,
    'aria-label': 'Report bug',
  },
};

export const AsDiv: Story = {
  render: (args) => (
    <div>
      <div className="typography-body-md mb-2">
        This might be needed when IconButton is used just as a visual element inside another
        interactive element - ex. trigger in multiselect
      </div>
      <IconButton {...args} />
    </div>
  ),
  args: {
    Icon: IconBugReport,
    asDiv: true,
  },
};

const presets: IconButtonProps['preset'][] = ['filled', 'border', 'ghost'];
const variants: IconButtonProps['variant'][] = ['primary', 'secondary', 'danger', 'inverse'];
const sizes: IconButtonProps['size'][] = ['sm', 'md', 'lg'];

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
                      <IconButton
                        Icon={IconBugReport}
                        size={size}
                        variant={variant}
                        preset={preset}
                        aria-label="Report bug"
                      />
                    </div>
                    <div className="flex h-12 justify-center">
                      <IconButton
                        Icon={IconBugReport}
                        size={size}
                        variant={variant}
                        preset={preset}
                        disabled
                        aria-label="Report bug"
                      />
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
          <div className="typography-label-md">Use Icon Button as anchor:</div>

          <div className="mt-2 flex gap-4">
            <a href="https://google.pl">
              <IconButton Icon={IconBugReport} aria-label="Report bug" />
            </a>
          </div>
        </div>
      </div>
    </div>
  ),
};
