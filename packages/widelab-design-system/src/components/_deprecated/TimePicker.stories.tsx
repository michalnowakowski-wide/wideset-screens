import { Meta, StoryObj } from '@storybook/react-vite';

import { TimePicker } from './TimePicker';

const meta = {
  title: 'Components (Deprecated)/TimePicker',
  tags: ['autodocs'],
  component: TimePicker,
} satisfies Meta<typeof TimePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    className: 'w-72',
  },
};

export const HasError: Story = {
  render: (args) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    className: 'w-72',
    error: 'This field is required',
  },
};

export const WithTriggerPrefix: Story = {
  render: (args) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    className: 'w-72',
    withPrefix: true,
  },
};

export const Format12h: Story = {
  render: (args) => <TimePicker {...args} />,
  args: {
    placeholder: 'Pick time',
    className: 'w-72',
    format: '12h',
  },
};

export const CustomMinMax: Story = {
  render: (args) => <TimePicker {...args} />,
  args: {
    min: '08:00',
    max: '16:00',
    intervalInMinutes: 30,
    placeholder: 'Pick time',
    label: 'Select time',
    required: true,
    className: 'w-72',
  },
};
