import type { Meta, StoryObj } from '@storybook/react-vite';

import { Shortcut, ShortcutProps, SymbolsMap } from './Shortcut';

const emphasis: ShortcutProps['emphasis'][] = ['low', 'high'];

const meta = {
  title: 'Components (Deprecated)/Shortcut',
  tags: ['autodocs'],
  component: Shortcut,
  argTypes: {
    emphasis: {
      control: 'radio',
      options: emphasis,
    },
  },
} satisfies Meta<typeof Shortcut>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <Shortcut {...args} />,
  args: {
    symbols: ['Command', 'Control', 'Option'],
  },
};

export const AllSymbols = {
  render: () => (
    <div className="flex gap-4">
      {Object.keys(SymbolsMap).map((symbol) => (
        <Shortcut key={symbol} symbols={[symbol]} className="grow-0" />
      ))}
      <Shortcut symbols={['Delete', 'A']} />
    </div>
  ),
};

export const CustomSymbols = {
  render: () => <Shortcut symbols={['Command', 'Any', 'String', '123']} />,
};
