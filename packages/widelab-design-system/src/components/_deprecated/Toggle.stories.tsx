import { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { IconClose } from 'src/icons';

import { Toggle } from './Toggle';

export default {
  title: 'Components (Deprecated)/Toggle',
  component: Toggle,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div className="bg-dynamic-background-secondary-opacity-default p-4">
        <Story />
      </div>
    ),
  ],
} as Meta;

export const Default = () => <Toggle>Toggle</Toggle>;

export const Icon = () => <Toggle Icon={IconClose} title="Toggle Icon" />;

export const Controlled = () => {
  const [pressed, setPressed] = useState(false);

  return (
    <Toggle pressed={pressed} onPressedChange={setPressed}>
      Toggle
    </Toggle>
  );
};

export const Uncontrolled = () => {
  const onChange = (pressed: boolean) => {
    console.log('pressed', pressed);
  };
  return <Toggle onPressedChange={onChange}>Toggle</Toggle>;
};

export const UncontrolledWithDefaultValue = () => {
  const onChange = (pressed: boolean) => {
    console.log('pressed', pressed);
  };
  return (
    <Toggle onPressedChange={onChange} defaultPressed>
      Toggle
    </Toggle>
  );
};

export const AllVariants = () => (
  <div className="flex gap-2">
    <div className="flex flex-col gap-2">
      <Toggle size="sm" pressed={false}>
        Toggle
      </Toggle>
      <Toggle size="sm" disabled>
        Disabled
      </Toggle>
      <Toggle size="sm" pressed>
        Pressed
      </Toggle>
    </div>
    <div className="flex flex-col gap-2">
      <Toggle size="sm" Icon={IconClose} pressed={false} title="Toggle Icon" />
      <Toggle size="sm" Icon={IconClose} disabled title="Toggle Icon" />
      <Toggle size="sm" Icon={IconClose} pressed title="Toggle Icon" />
    </div>
    <div className="flex flex-col gap-2">
      <Toggle pressed={false}>Toggle</Toggle>
      <Toggle disabled>Disabled</Toggle>
      <Toggle pressed>Pressed</Toggle>
    </div>
    <div className="flex flex-col gap-2">
      <Toggle Icon={IconClose} pressed={false} title="Toggle Icon" />
      <Toggle Icon={IconClose} disabled title="Toggle Icon" />
      <Toggle Icon={IconClose} pressed title="Toggle Icon" />
    </div>
  </div>
);
