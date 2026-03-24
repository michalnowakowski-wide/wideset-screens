import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';

import { ProgressBar } from './ProgressBar';
import { ProgressBarProps } from './ProgressBar.types';

const variants: ProgressBarProps['variant'][] = ['default', 'error', 'success'];
const types: NonNullable<ProgressBarProps['type']>[] = ['bar', 'circle'];

const meta = {
  title: 'Components/ProgressBar',
  tags: ['autodocs'],
  component: ProgressBar,
  argTypes: {
    label: {
      description: 'Optional label shown above the bar.',
    },
    value: {
      description: 'Current progress value from 0 to 100.',
    },
    description: {
      description: 'Helper text shown below the progress indicator.',
    },
    fixedWidth: {
      description: 'Keeps label/description area aligned to a fixed width.',
    },
    variant: {
      control: 'radio',
      options: variants,
      description: 'The visual variant of the progress indicator.',
    },
    type: {
      control: 'radio',
      options: types,
      description: 'The style type of the progress indicator.',
    },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-80">
      <ProgressBar {...args} />
    </div>
  ),
  args: {
    label: 'Progress',
    value: 33,
    description: 'Description',
    variant: 'default',
    type: 'bar',
  },
};

export const BarProgress: Story = {
  render: (args) => (
    <div className="max-w-80">
      <ProgressBar {...args} />
    </div>
  ),
  args: {
    value: 50,
    type: 'bar',
    label: 'Label',
    description: 'Description',
  },
};

export const BarSuccess: Story = {
  render: (args) => (
    <div className="max-w-80">
      <ProgressBar {...args} />
    </div>
  ),
  args: {
    value: 50,
    type: 'bar',
    variant: 'success',
    label: 'Label',
    description: 'Success message',
  },
};

export const BarError: Story = {
  render: (args) => (
    <div className="max-w-80">
      <ProgressBar {...args} />
    </div>
  ),
  args: {
    value: 50,
    type: 'bar',
    variant: 'error',
    label: 'Label',
    description: 'Error message',
  },
};

export const BarAnimatied: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState(0);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      const steps = [0, 30, 40, 70, 100];
      let index = 0;
      const interval = setInterval(() => {
        index = (index + 1) % steps.length;
        setValue(steps[index]);
      }, 1000);

      return () => clearInterval(interval);
    }, []);

    return (
      <div className="max-w-80">
        <ProgressBar {...args} value={value} />
      </div>
    );
  },
  args: {
    type: 'bar',
    label: 'Label',
    description: 'Description',
  },
};

export const CircleProgress: Story = {
  args: {
    value: 50,
    type: 'circle',
    description: 'Completed',
  },
};

export const CircleSuccess: Story = {
  args: {
    value: 100,
    type: 'circle',
    variant: 'success',
    description: 'Completed',
  },
};

export const CircleError: Story = {
  args: {
    value: NaN,
    type: 'circle',
    variant: 'error',
    label: 'Error loading',
  },
};

export const CircleAnimated: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState(0);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useEffect(() => {
      const steps = [0, 30, 40, 70, 100];
      let index = 0;
      const interval = setInterval(() => {
        index = (index + 1) % steps.length;
        setValue(steps[index]);
      }, 1000);

      return () => clearInterval(interval);
    }, []);

    return (
      <div className="max-w-80">
        <ProgressBar {...args} value={value} />
      </div>
    );
  },
  args: {
    type: 'circle',
    description: 'Description',
    fixedWidth: true,
  },
};
