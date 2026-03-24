import type { Meta, StoryObj } from '@storybook/react-vite';
import capitalize from 'lodash/capitalize';

import { Divider } from './Divider';

const styles = ['solid', 'dashed'] as const;
const emphasises = ['thin', 'default', 'bold'] as const;
const weights = ['subtle', 'base', 'strong'] as const;

const meta = {
  title: 'Components/Divider',
  tags: ['autodocs'],
  component: Divider,
  argTypes: {
    className: {
      control: 'text',
      description: 'Additional CSS classes',
      table: { defaultValue: { summary: '' } },
    },
    text: {
      control: 'text',
      description: 'Text content',
      table: { defaultValue: { summary: 'Divider' }, type: { summary: 'string | undefined' } },
    },
    style: {
      options: styles,
      control: 'select',
      description: 'Style of the divider',
      table: { defaultValue: { summary: 'solid' }, type: { summary: "'solid' | 'dashed'" } },
    },
    emphasis: {
      options: emphasises,
      control: 'select',
      description: 'Emphasis of the divider',
      table: {
        defaultValue: { summary: 'default' },
        type: { summary: "'thin' | 'default' | 'bold'" },
      },
    },
    textAlign: {
      options: ['left', 'center', 'right'],
      control: 'select',
      description: 'Text alignment',
      table: {
        defaultValue: { summary: 'center' },
        type: { summary: "'left' | 'center' | 'right'" },
      },
    },
    weight: {
      options: weights,
      control: 'select',
      description: 'Weight of the text',
      table: {
        defaultValue: { summary: 'base' },
        type: { summary: "'subtle' | 'base' | 'strong'" },
      },
    },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="h-30 overflow-y-auto">
      <Divider className={`${args.className || ''}`} {...args} />
    </div>
  ),
  args: {
    className: '',
    text: 'Divider',
    style: 'solid',
    emphasis: 'default',
    textAlign: 'center',
    weight: 'base',
  },
};

export const Alignments: Story = {
  render: () => (
    <div className="flex flex-col gap-16 overflow-y-auto">
      <Divider textAlign="left" text="Left" />
      <Divider textAlign="center" text="Center" />
      <Divider textAlign="right" text="Right" />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex w-full flex-row gap-20 p-8">
      {styles.map((style) => (
        <div className="flex w-full flex-col gap-16" key={style}>
          <h3 className="typography-label-strong-lg text-center capitalize">{capitalize(style)}</h3>
          {weights.map((weight) => (
            <div className="flex flex-col gap-12" key={weight}>
              {emphasises.map((emphasis) => (
                <Divider
                  key={emphasis}
                  emphasis={emphasis}
                  weight={weight}
                  style={style}
                  text={`${capitalize(weight)} ${capitalize(emphasis)}`}
                />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  ),
};

export const TruncatedText: Story = {
  render: (args) => (
    <div className="flex flex-col gap-16">
      <Divider {...args} textAlign="left" />
      <Divider {...args} textAlign="center" />
      <Divider {...args} textAlign="right" />
    </div>
  ),
  args: {
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
  },
};
