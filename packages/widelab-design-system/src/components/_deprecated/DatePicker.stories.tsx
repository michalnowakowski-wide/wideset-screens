import { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { formatDateToISOString } from 'src/logic/date';
import { DateStringRange } from 'src/types/date.types';

import { Button } from './button/Button';
import { DatePicker, DatePickerProps } from './DatePicker';

const sizes: DatePickerProps['size'][] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components (Deprecated)/DatePicker',
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
    },
  },
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <DatePicker className="w-72" {...args} />,
};

export const Controlled = () => {
  const [value, setValue] = useState<string | undefined>(formatDateToISOString(new Date()));

  const onChange = (newValue: string | undefined) => {
    setValue(newValue);
  };

  return <DatePicker className="w-72" onSelect={onChange} selected={value} />;
};

export const ControlledWithDelayedValue = () => {
  const [value, setValue] = useState<string | undefined>();

  useEffect(() => {
    setTimeout(() => {
      setValue('2021-02-04');
    }, 1000);
  }, [setValue]);

  const onChange = (newValue: string | undefined) => {
    setValue(newValue);
  };

  return <DatePicker className="w-72" onSelect={onChange} selected={value} />;
};

export const Uncontrolled = () => {
  const onChange = (newValue: string | undefined) => {
    console.log('newValue', newValue);
  };

  return <DatePicker className="w-72" onSelect={onChange} />;
};

export const UncontrolledWithDefaultValue = () => {
  const onChange = (newValue: string | undefined) => {
    console.log('newValue', newValue);
  };

  return <DatePicker className="w-72" onSelect={onChange} defaultSelected="2000-05-20" />;
};

export const NoCloseAfterDateSelection = {
  render: (args: DatePickerProps) => <DatePicker className="w-72" {...args} />,
  args: {
    closeOnSelect: false,
  },
};

export const WithFooter = () => {
  const onChange = (value: string | undefined) => {
    console.log('value', value);
  };

  return <DatePicker className="w-72" onSelect={onChange} footer="Based on Pacific Time zone." />;
};

export const WithCustomFooter = () => {
  const onChange = (value: string | undefined) => {
    console.log('value', value);
  };

  return (
    <DatePicker
      mode="single"
      className="w-72"
      onSelect={onChange}
      footer={
        <div className="typography-caption-strong-md text-red-700">
          This can be ReactNode <Button>Click</Button>
        </div>
      }
    />
  );
};

export const CustomFormatAndPlaceholder = () => {
  const onChange = (value: string | undefined) => {
    console.log('value', value);
  };

  return (
    <DatePicker
      className="w-72"
      onSelect={onChange}
      dateFormat="dd.MM.yyyy"
      placeholder="Pick your birth day"
    />
  );
};

export const Range = () => {
  const onChange = (range: DateStringRange) => {
    console.log('range', range);
  };

  return <DatePicker className="w-72" mode="range" onSelect={onChange} />;
};

export const RangeControlled = () => {
  const [range, setRange] = useState<DateStringRange | undefined>({
    from: formatDateToISOString(new Date()),
    to: undefined,
  });

  const onChange = (range: DateStringRange | undefined) => {
    setRange(range);
  };

  return <DatePicker className="w-72" mode="range" onSelect={onChange} selected={range} />;
};

export const RangeUncontrolled = () => {
  const onChange = (range: DateStringRange | undefined) => {
    console.log('range', range);
  };

  return <DatePicker className="w-72" mode="range" onSelect={onChange} />;
};

export const RangeUncontrolledWithDefaultValue = () => {
  const onChange = (range: DateStringRange | undefined) => {
    console.log('range', range);
  };

  return (
    <DatePicker
      className="w-72"
      mode="range"
      onSelect={onChange}
      defaultSelected={{ from: '1990-06-18' }}
    />
  );
};

export const RangeNoCloseAfterRangeSelection = () => {
  const onChange = (range: DateStringRange | undefined) => {
    console.log('range', range);
  };

  return <DatePicker className="w-72" mode="range" onSelect={onChange} closeOnSelect={false} />;
};
