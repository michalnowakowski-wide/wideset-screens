import { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button/Button';
import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'inverse'],
      description: 'The visual variant of the tooltip',
      defaultValue: 'default',
    },
    delayDuration: {
      control: 'number',
      description: 'The delay duration before showing the tooltip (in milliseconds)',
      defaultValue: 100,
    },
  },
} satisfies Meta<typeof Tooltip>;

export default meta;

export const Default: StoryObj<typeof Tooltip> = {
  render: (args) => (
    <div className="flex w-full items-center justify-center p-16">
      <Tooltip {...args}>
        <Tooltip.Trigger asChild>
          <Button>Hover me</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
          <Tooltip.Description>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </Tooltip.Description>
        </Tooltip.Content>
      </Tooltip>
    </div>
  ),
  args: {
    variant: 'default',
    delayDuration: 100,
  },
};

export const WithAndWithoutArrow: StoryObj<typeof Tooltip> = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="flex w-full items-center justify-center gap-4">
        <Tooltip variant="inverse">
          <Tooltip.Trigger asChild>
            <Button>Hover me (arrow)</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>
        <Tooltip variant="inverse" arrow={false}>
          <Tooltip.Trigger asChild>
            <Button>Hover me (no arrow)</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>
      </div>
      <div className="flex w-full items-center justify-center gap-4">
        <Tooltip>
          <Tooltip.Trigger asChild>
            <Button variant="secondary">Hover me (arrow)</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>
        <Tooltip arrow={false}>
          <Tooltip.Trigger asChild>
            <Button variant="secondary">Hover me (no arrow)</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>
      </div>
    </div>
  ),
};

export const Positions: StoryObj<typeof Tooltip> = {
  render: () => (
    <div className="flex h-60 w-full items-center justify-center gap-4">
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Top</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="top">
          <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Right</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="right">
          <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Bottom</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="bottom">
          <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Left</Button>
        </Tooltip.Trigger>
        <Tooltip.Content side="left">
          <Tooltip.Label>Lorem ipsum dolor</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>
    </div>
  ),
};

export const CustomDelay: StoryObj<typeof Tooltip> = {
  render: () => (
    <div className="flex w-full items-center justify-center gap-4">
      <Tooltip delayDuration={1000}>
        <Tooltip.Trigger asChild>
          <Button>Slow (1s delay)</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Label>This tooltip appears after 1 second</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>

      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Fast (100ms delay)</Button>
        </Tooltip.Trigger>
        <Tooltip.Content>
          <Tooltip.Label>This tooltip appears quickly</Tooltip.Label>
        </Tooltip.Content>
      </Tooltip>
    </div>
  ),
};

export const WithMaxWidth: StoryObj<typeof Tooltip> = {
  render: () => (
    <div className="flex w-full items-center justify-center gap-4">
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Narrow tooltip</Button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content className="max-w-48">
            <Tooltip.Label>Short Label</Tooltip.Label>
            <Tooltip.Description>
              This tooltip has a maximum width of 12rem (192px) and will wrap text if needed.
            </Tooltip.Description>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip>
      <Tooltip>
        <Tooltip.Trigger asChild>
          <Button>Wide tooltip</Button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content className="max-w-80">
            <Tooltip.Label>Longer Label</Tooltip.Label>
            <Tooltip.Description>
              This tooltip has a maximum width of 20rem (320px) and can accommodate longer text
              content while still maintaining readability.
            </Tooltip.Description>
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip>
    </div>
  ),
};
