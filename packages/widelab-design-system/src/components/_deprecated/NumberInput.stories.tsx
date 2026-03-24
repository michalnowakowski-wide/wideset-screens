import type { Meta } from '@storybook/react-vite';
import { useEffect, useState } from 'react';

import { NumberInput, NumberInputProps } from './NumberInput';

const sizes: NumberInputProps['size'][] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components (Deprecated)/NumberInput',
  tags: ['autodocs'],
  component: NumberInput,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
    },
  },
} satisfies Meta<typeof NumberInput>;

export default meta;

export const Default = () => {
  return (
    <div className="max-w-xs">
      <NumberInput defaultValue={10} />
    </div>
  );
};

export const AllowNegative = () => {
  return (
    <div className="max-w-xs">
      <NumberInput defaultValue={10} allowNegative />
    </div>
  );
};

export const AllowDecimal = () => {
  return (
    <div className="max-w-xs">
      <NumberInput defaultValue={10} allowDecimal />
    </div>
  );
};

export const MoreDecimalDigits = () => {
  return (
    <div className="max-w-xs">
      <NumberInput defaultValue={10} allowDecimal maxDecimalDigits={5} />
    </div>
  );
};

export const AllowNegativeDecimal = () => {
  return (
    <div className="max-w-xs">
      <NumberInput defaultValue={10} allowDecimal allowNegative />
    </div>
  );
};

export const AllVariants = () => {
  return (
    <div className="flex gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col gap-4">
          <NumberInput placeholder="Disabled" disabled size={size} />
          <NumberInput placeholder="Error" hasError size={size} />
          <NumberInput placeholder="Placeholder" defaultValue={10} size={size} />
        </div>
      ))}
    </div>
  );
};

export const Uncontrolled = () => {
  return (
    <div className="max-w-xs">
      <NumberInput
        onChange={(v) => {
          console.log('value', v);
        }}
      />
    </div>
  );
};

export const UncontrolledWithDefaultValue = () => {
  return (
    <div className="max-w-xs">
      <NumberInput
        defaultValue={20}
        onChange={(v) => {
          console.log('value', v);
        }}
      />
    </div>
  );
};

export const Controlled = () => {
  const [value, setValue] = useState<number>(10);
  return (
    <div className="max-w-xs">
      <NumberInput value={value} onChange={(v) => setValue(v as number)} />
    </div>
  );
};

export const ControlledWithDelayedInitialValue = () => {
  const [value, setValue] = useState<number>();

  useEffect(() => {
    setTimeout(() => {
      setValue(20);
    }, 1000);
  }, [setValue]);

  return (
    <div className="max-w-xs">
      <NumberInput value={value} onChange={(v) => setValue(v as number)} />
    </div>
  );
};
