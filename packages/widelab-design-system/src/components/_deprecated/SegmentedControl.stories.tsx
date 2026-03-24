import { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { IconBugReport, IconCheck, IconClose } from 'src/icons';

import { SegmentedControl, SegmentedControlProps } from './SegmentedControl';

const sizes: SegmentedControlProps['size'][] = ['sm', 'md'];
const fullWidth: SegmentedControlProps['fullWidth'][] = [false, true];

const meta = {
  title: 'Components (Deprecated)/SegmentedControl',
  tags: ['autodocs'],
  component: SegmentedControl,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
    },
    fullWidth: {
      control: { type: 'boolean' },
    },
    asChild: {
      table: {
        disable: true,
      },
    },
    icon: {
      table: {
        disable: true,
      },
    },
  },
} as Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  render: (args) => (
    <SegmentedControl type="single" defaultValue="a" {...args}>
      <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
      <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
      <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
    </SegmentedControl>
  ),
  args: {},
};

export const Multiple: Story = {
  render: (args) => (
    <SegmentedControl type="multiple" defaultValue={['a', 'c']} {...args}>
      <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
      <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
      <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
    </SegmentedControl>
  ),
  args: {},
};

export const Icons: Story = {
  render: (args) => (
    <SegmentedControl type="single" icon defaultValue="a" {...args}>
      <SegmentedControl.Item value="a" Icon={IconCheck} />
      <SegmentedControl.Item value="b" Icon={IconBugReport} />
      <SegmentedControl.Item value="c" Icon={IconClose} />
    </SegmentedControl>
  ),
  args: {},
};

export const FullWidth: Story = {
  render: (args) => (
    <SegmentedControl type="single" icon defaultValue="a" {...args}>
      <SegmentedControl.Item value="a">A</SegmentedControl.Item>
      <SegmentedControl.Item value="b">Lorem Ipsum Dolor Sit Amet</SegmentedControl.Item>
      <SegmentedControl.Item value="c" Icon={IconClose} />
    </SegmentedControl>
  ),
  args: {
    fullWidth: true,
  },
};

export const AllVariants = () => {
  return (
    <div className="flex flex-col items-start gap-4">
      {fullWidth.map((isFullWidth) => (
        <div key={`${isFullWidth}`} className="flex w-full flex-col items-start gap-4">
          {sizes.map((size) => (
            <div key={size} className="flex w-full flex-col items-start gap-4">
              <SegmentedControl type="single" size={size} defaultValue="a" fullWidth={isFullWidth}>
                <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
                <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
                <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
              </SegmentedControl>

              <SegmentedControl
                type="single"
                icon
                defaultValue="a"
                size={size}
                fullWidth={isFullWidth}
              >
                <SegmentedControl.Item value="a" Icon={IconCheck} />
                <SegmentedControl.Item value="b" Icon={IconBugReport} />
                <SegmentedControl.Item value="c" Icon={IconClose} />
              </SegmentedControl>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export const SingleWithoutPossibilityToDeselect = () => {
  const [value, setValue] = useState('a');

  return (
    <SegmentedControl
      type="single"
      value={value}
      onValueChange={(v) => {
        if (v) setValue(v);
      }}
    >
      <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
      <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
      <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
    </SegmentedControl>
  );
};

export const Controlled = () => {
  const [value, setValue] = useState('a');
  const [values, setValues] = useState(['a']);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-start">
        <div className="typography-label-md">Single</div>
        <SegmentedControl type="single" value={value} onValueChange={setValue}>
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>

      <div className="flex flex-col items-start">
        <div className="typography-label-md">Multiple</div>
        <SegmentedControl type="multiple" value={values} onValueChange={setValues}>
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>
    </div>
  );
};

export const Uncontrolled = () => {
  const onSingleChange = (v: string) => {
    console.log('single', v);
  };

  const onMultipleChange = (v: string[]) => {
    console.log('multiple', v);
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-start">
        <div className="typography-label-md">Single</div>
        <SegmentedControl type="single" onValueChange={onSingleChange}>
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>

      <div className="flex flex-col items-start">
        <div className="typography-label-md">Multiple</div>
        <SegmentedControl type="multiple" onValueChange={onMultipleChange}>
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>
    </div>
  );
};

export const UncontrolledWithDefaultValue = () => {
  const onSingleChange = (v: string) => {
    console.log('single', v);
  };

  const onMultipleChange = (v: string[]) => {
    console.log('multiple', v);
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col items-start">
        <div className="typography-label-md">Single</div>
        <SegmentedControl type="single" onValueChange={onSingleChange} defaultValue="a">
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>

      <div className="flex flex-col items-start">
        <div className="typography-label-md">Multiple</div>
        <SegmentedControl
          type="multiple"
          onValueChange={onMultipleChange}
          defaultValue={['a', 'c']}
        >
          <SegmentedControl.Item value="a">Option A</SegmentedControl.Item>
          <SegmentedControl.Item value="b">Option B</SegmentedControl.Item>
          <SegmentedControl.Item value="c">Option C</SegmentedControl.Item>
        </SegmentedControl>
      </div>
    </div>
  );
};
