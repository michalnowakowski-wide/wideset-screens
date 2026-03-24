import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TextInput } from '../text-input/TextInput';
import { Slider } from './Slider';

const meta = {
  title: 'Components/Slider',
  tags: ['autodocs'],
  component: Slider,
  argTypes: {
    type: {
      control: 'radio',
      options: ['single', 'range'],
      description: 'The type of slider',
      table: {
        type: { summary: "'single' | 'range'" },
        defaultValue: { summary: "'single'" },
      },
    },
    labels: {
      control: 'select',
      options: [undefined, 'left', 'right', 'side', 'bottom'],
      description: 'Position of min/max labels',
      table: {
        type: { summary: "'left' | 'right' | 'side' | 'bottom'" },
        defaultValue: { summary: 'undefined' },
      },
    },
    min: {
      control: 'number',
      description: 'Minimum value',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    max: {
      control: 'number',
      description: 'Maximum value',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '100' },
      },
    },
    step: {
      control: 'number',
      description: 'Step increment',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the slider is disabled',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    showTooltipValue: {
      control: 'select',
      options: [undefined, true, false, 'top', 'right', 'bottom', 'left'],
      description: 'Show tooltip with current value',
      table: {
        type: { summary: "boolean | 'top' | 'right' | 'bottom' | 'left'" },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    const { type, min = 0, max = 100, ...rest } = args;
    const computedDefaultValue =
      type === 'range'
        ? [min + (max - min) * 0.25, min + (max - min) * 0.75]
        : [min + (max - min) * 0.5];

    return (
      <div className="w-96">
        <Slider
          key={type}
          type={type}
          min={min}
          max={max}
          defaultValue={computedDefaultValue}
          {...rest}
        />
      </div>
    );
  },
  args: {
    type: 'single',
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
    labels: 'side',
  },
};

export const Range = () => {
  const value = [10, 50];
  const onChange = (v: number[]) => {
    console.log('new value', v);
  };

  return (
    <div className="w-96">
      <Slider defaultValue={value} onValueChange={onChange} type="range" step={10} />
    </div>
  );
};

export const Labels = () => (
  <div className="flex w-96 flex-col gap-20">
    <div>
      <div className="text-static-base typography-body-md pb-4">Left</div>
      <Slider defaultValue={[0]} max={100} labels="left" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Right</div>
      <Slider defaultValue={[25]} max={100} labels="right" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Side</div>
      <Slider defaultValue={[50]} max={100} labels="side" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Bottom</div>
      <Slider defaultValue={[100]} max={100} labels="bottom" />
    </div>
  </div>
);

export const MinMax = () => (
  <div className="flex w-96 flex-col gap-20">
    <div>
      <div className="text-static-base typography-body-md pb-4">Min (20)</div>
      <Slider type="single" min={20} defaultValue={[50]} labels="side" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Max (50)</div>
      <Slider type="single" max={50} defaultValue={[25]} labels="side" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Min (10) and max (90)</div>
      <Slider type="single" min={10} max={90} defaultValue={[50]} labels="side" />
    </div>
  </div>
);

export const Disabled = () => (
  <div className="flex w-96 flex-col gap-20">
    <div>
      <div className="text-static-base typography-body-md pb-4">Single disabled</div>
      <Slider type="single" disabled defaultValue={[50]} labels="side" />
    </div>
    <div>
      <div className="text-static-base typography-body-md pb-4">Range disabled</div>
      <Slider type="range" disabled defaultValue={[20, 70]} labels="side" />
    </div>
  </div>
);

export const WithInputControls = () => {
  const min = 0;
  const max = 100;
  const [value, setValue] = useState([20, 80]);

  const handleInputChange = (index: number, inputValue: number) => {
    const newValue = [...value];
    newValue[index] = Math.min(Math.max(inputValue, min), max);
    setValue(newValue);
  };

  return (
    <div className="flex w-96 flex-col gap-4">
      <Slider type="range" min={min} max={max} value={value} onValueChange={setValue} />
      <div className="flex items-center gap-4 pt-6">
        <TextInput size="sm">
          <TextInput.Input
            type="number"
            min={min}
            max={value[1]}
            value={value[0]}
            onChange={(e) => handleInputChange(0, Number(e.target.value))}
          />
        </TextInput>
        <span className="text-static-subtle typography-body-md">-</span>
        <TextInput size="sm">
          <TextInput.Input
            type="number"
            min={value[0]}
            max={max}
            value={value[1]}
            onChange={(e) => handleInputChange(1, Number(e.target.value))}
          />
        </TextInput>
      </div>
    </div>
  );
};

export const WithTooltip = () => (
  <div className="w-96">
    <Slider defaultValue={[50]} max={100} showTooltipValue />
  </div>
);
