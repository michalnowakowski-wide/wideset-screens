import { Meta, StoryObj } from '@storybook/react-vite';

import { TimeRangePicker } from './TimeRangePicker';

const meta = {
  title: 'Components (Deprecated)/TimeRangePicker',
  tags: ['autodocs'],
  component: TimeRangePicker,
} satisfies Meta<typeof TimeRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <TimeRangePicker {...args} />,
  args: {
    label: 'Select time',
    required: true,
    onValueChange: (event) => {
      console.log({ event });
    },
  },
};

export const WithTriggerPrefix: Story = {
  render: (args) => <TimeRangePicker {...args} />,
  args: {
    label: 'Select time',
    required: true,
    onValueChange: (event) => {
      console.log({ event });
    },
    withPrefix: true,
  },
};

export const Format12h: Story = {
  render: (args) => <TimeRangePicker {...args} />,
  args: {
    hasErrorFrom: true,
    hasErrorTo: true,
    label: 'Select time',
    required: true,
    onValueChange: (event) => {
      console.log({ event });
    },
    withPrefix: true,
    format: '12h',
  },
};
