import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { TimePicker } from './Timepicker';
import { TimePickerProps } from './Timepicker.types';

const meta = {
  title: 'Form/TimePicker',
  tags: ['autodocs'],
  component: TimePicker,
  argTypes: {
    format: {
      control: 'radio',
      options: ['12h', '24h'],
      description: 'Time display format. 24h uses 00:00–23:59, 12h uses 12:00 AM–11:59 PM.',
      table: {
        type: { summary: '12h | 24h' },
        defaultValue: { summary: '24h' },
      },
    },
    min: {
      control: 'text',
      description: 'Minimum time boundary in HH:mm format. Options before this time are excluded.',
      table: {
        type: { summary: 'string' },
      },
    },
    max: {
      control: 'text',
      description: 'Maximum time boundary in HH:mm format. Options after this time are excluded.',
      table: {
        type: { summary: 'string' },
      },
    },
    intervalInMinutes: {
      control: 'number',
      description: 'Interval between time options in minutes.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '15' },
      },
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text when no time is selected.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Time' },
      },
    },
    value: {
      control: 'text',
      description: 'Currently selected time value in HH:mm format (e.g. "09:30").',
      table: {
        type: { summary: 'string' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the time picker interaction.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: TimePickerProps) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    format: '24h',
  },
};

export const Format12h: Story = {
  render: (args: TimePickerProps) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    format: '12h',
  },
};

export const CustomMinMax: Story = {
  render: (args: TimePickerProps) => <TimePicker {...args} />,
  args: {
    min: '08:00',
    max: '16:00',
    intervalInMinutes: 30,
    placeholder: 'Pick time',
  },
};

const TimeRangeExample = () => {
  const [from, setFrom] = useState<string | undefined>();
  const [to, setTo] = useState<string | undefined>();

  return (
    <div className="inline-flex items-center gap-8">
      <div>
        <p className="typography-body-sm text-static-subtle">From</p>
        <TimePicker
          mode="from"
          min="08:00"
          max="18:00"
          intervalInMinutes={30}
          placeholder="From"
          value={from}
          onValueChange={(value) => {
            setFrom(value);
            if (to && value >= to) setTo(undefined);
          }}
        />
      </div>
      <div>
        <p className="typography-body-sm text-static-subtle">To</p>
        <TimePicker
          mode="to"
          min={from ?? '08:00'}
          max="18:00"
          intervalInMinutes={30}
          placeholder="To"
          value={to}
          onValueChange={setTo}
          disabled={!from}
        />
      </div>
    </div>
  );
};

export const TimeRange: Story = {
  render: () => <TimeRangeExample />,
};
