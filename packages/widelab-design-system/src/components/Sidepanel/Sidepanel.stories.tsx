import type { StoryObj } from '@storybook/react-vite';
import { IconClose, IconSearch } from 'src/icons';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { Sidepanel } from './Sidepanel';
import { SidepanelPanelProps } from './Sidepanel.types';

const sizes: SidepanelPanelProps['size'][] = ['sm', 'md', 'lg'];
const sides: SidepanelPanelProps['side'][] = ['top', 'right', 'bottom', 'left'];

const meta = {
  title: 'Components/Sidepanel',
  tags: ['autodocs'],
  component: Sidepanel,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
      description:
        'The size of the sidepanel defines the width (for left or right side) or height (for top or bottom side) of the sidepanel.',
      table: {
        defaultValue: { summary: 'md' },
      },
    },
    side: {
      control: 'radio',
      options: sides,
      description: 'The side defines where the sidepanel is rendered from.',
      table: {
        defaultValue: { summary: 'right' },
      },
    },
    open: {
      table: {
        disable: true,
      },
    },
  },
};
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Sidepanel.Root>
      <Sidepanel.Trigger asChild>
        <Button size="md">Open sidepanel</Button>
      </Sidepanel.Trigger>
      <Sidepanel.Panel {...args}>
        <Sidepanel.Actions>
          <IconButton
            aria-label="Search"
            icon={IconSearch}
            preset="border"
            variant="secondary"
            size="sm"
            type="button"
            className="size-forms-sm p-0"
          />

          <Sidepanel.Close asChild>
            <IconButton
              aria-label="Close sidepanel"
              icon={IconClose}
              preset="border"
              variant="secondary"
              size="sm"
              type="button"
              className="size-forms-sm p-0"
            />
          </Sidepanel.Close>
        </Sidepanel.Actions>

        <Sidepanel.Header>
          <Sidepanel.Title>Sidepanel Title</Sidepanel.Title>
          <Sidepanel.Description>Sidepanel Description</Sidepanel.Description>
        </Sidepanel.Header>
        <Sidepanel.Content>Content here</Sidepanel.Content>
        <Sidepanel.Footer>
          <Button preset="filled">Save</Button>
          <Sidepanel.Close asChild>
            <Button variant="secondary" preset="border">
              Cancel
            </Button>
          </Sidepanel.Close>
        </Sidepanel.Footer>
      </Sidepanel.Panel>
    </Sidepanel.Root>
  ),
  args: {
    size: 'md',
    side: 'right',
  },
};

export const AllSidesAndSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      {sides.map((side) => (
        <div key={side} className="flex flex-wrap gap-6">
          {sizes.map((size) => (
            <Sidepanel.Root key={`${side}-${size}`}>
              <Sidepanel.Trigger asChild>
                <Button size="md">
                  Open {side} {size}
                </Button>
              </Sidepanel.Trigger>
              <Sidepanel.Panel side={side} size={size}>
                <Sidepanel.Header>
                  <Sidepanel.Title>{`${side} ${size}`}</Sidepanel.Title>
                  <Sidepanel.Description>Sidepanel Description</Sidepanel.Description>
                </Sidepanel.Header>
                <Sidepanel.Content>
                  Content for {side} {size}
                </Sidepanel.Content>
                <Sidepanel.Footer>
                  <Button preset="filled">Save</Button>
                  <Sidepanel.Close asChild>
                    <Button variant="secondary" preset="border">
                      Cancel
                    </Button>
                  </Sidepanel.Close>
                </Sidepanel.Footer>
              </Sidepanel.Panel>
            </Sidepanel.Root>
          ))}
        </div>
      ))}
    </div>
  ),
};
