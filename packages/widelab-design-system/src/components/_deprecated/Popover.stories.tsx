import { Meta } from '@storybook/react-vite';

import { Button } from './button/Button';
import { Popover } from './Popover';

const meta = {
  title: 'Components (Deprecated)/Popover',
  tags: ['autodocs'],
} satisfies Meta<typeof Popover>;

export default meta;

export const Default = () => (
  <Popover>
    <Popover.Trigger asChild>
      <Button>Click me</Button>
    </Popover.Trigger>
    <Popover.Content align="start">
      <div className="w-64">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aliquid veniam illum ad officiis,
        nam facilis architecto ratione adipisci totam. Magnam?
      </div>
    </Popover.Content>
  </Popover>
);
