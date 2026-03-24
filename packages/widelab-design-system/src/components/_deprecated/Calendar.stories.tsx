import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { DateRange, OnSelectHandler } from 'react-day-picker';
import { formatDateToISOString } from 'src/logic/date';

import { Calendar } from './Calendar';

const meta = {
  title: 'Components (Deprecated)/Calendar',
  tags: ['autodocs'],
  component: Calendar,
} satisfies Meta<typeof Calendar>;

export default meta;

export const Default = () => (
  <Calendar
    onDayClick={(d) => console.log('day clicked: ', formatDateToISOString(d))}
    disabled={{ before: new Date() }}
  />
);

export const SingleChoice = () => {
  const [date, setDate] = useState<Date | undefined>();

  return (
    <Calendar mode="single" selected={date} onSelect={setDate} disabled={{ before: new Date() }} />
  );
};

export const MultipleChoice = () => {
  const [dates, setDates] = useState<Date[] | undefined>();

  return <Calendar mode="multiple" selected={dates} onSelect={setDates} />;
};

export const Range = () => {
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>();

  const handleDateSelect: OnSelectHandler<DateRange | undefined> = (range) => {
    setSelectedRange(range);
  };

  return <Calendar mode="range" selected={selectedRange} onSelect={handleDateSelect} />;
};
