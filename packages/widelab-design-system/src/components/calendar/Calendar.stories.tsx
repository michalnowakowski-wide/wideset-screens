import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { DateRange, OnSelectHandler } from 'react-day-picker';

import { Calendar } from './Calendar';
import { CalendarProps } from './Calendar.types';

type Story = StoryObj<typeof Calendar>;

const meta = {
  title: 'Components/Calendar',
  tags: ['autodocs'],
  component: Calendar,
  argTypes: {
    mode: {
      control: 'radio',
      options: ['single', 'range', 'multiple'],
      description: 'Date selection mode',
    },
    showOutsideDays: {
      control: 'boolean',
      description: 'Show days from adjacent months',
    },
    yearsPerPage: {
      control: 'number',
      description: 'Number of years shown per page in year picker popover',
    },
    footer: {
      control: 'text',
      description: 'Footer content below the calendar',
    },
    onMonthSelect: { table: { disable: true } },
    onYearSelect: { table: { disable: true } },
    onSelect: { table: { disable: true } },
  },
} satisfies Meta<typeof Calendar>;

export default meta;

export const Default: Story = {
  render: (args: CalendarProps) => <Calendar {...args} />,
  args: {
    mode: 'single',
    showOutsideDays: false,
    footer: 'Pick a date',
  },
};

export const Single = () => {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <Calendar
      footer="Pick a date"
      mode="single"
      selected={date}
      onSelect={setDate}
      disabled={{ before: new Date() }}
    />
  );
};

export const Range = () => {
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>();

  const handleDateSelect: OnSelectHandler<DateRange | undefined> = (range) => {
    setSelectedRange(range);
  };

  return (
    <Calendar
      mode="range"
      selected={selectedRange}
      onSelect={handleDateSelect}
      disabled={{ before: new Date() }}
    />
  );
};
