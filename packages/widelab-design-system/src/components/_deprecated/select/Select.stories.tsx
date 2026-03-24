import type { Meta } from '@storybook/react-vite';
import { useState } from 'react';
import { IconArrowRight, IconBugReport, IconCheck } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Avatar } from '../../avatar/Avatar';
import { Button } from '../button/Button';
import { ListItem } from '../ListItem';
import { Shortcut, ShortcutProps } from '../Shortcut';
import { Select, SelectProps } from './Select';
import { SelectField } from './SelectField';

const meta: Meta<typeof Select> = {
  title: 'Components (Deprecated)/Select',
  tags: ['autodocs'],
  component: Select,
  argTypes: {},
  parameters: {
    layout: 'centered',
  },
};

export default meta;

const baseOptions = [
  {
    label: 'Poland ❤',
    value: 'poland',
  },
  {
    label: 'USA',
    value: 'usa',
  },
  {
    label: 'Germany',
    value: 'germany',
  },
  {
    label: 'Canada',
    value: 'canada',
    disabled: true,
  },
  {
    label: 'UK',
    value: 'uk',
  },
];

export const BaseSelect = () => {
  const handleChange = (v: string) => {
    console.log('selected value ', v);
  };
  return (
    <div className="flex flex-col">
      <div>Border</div>
      <Select
        options={baseOptions}
        placeholder="Select country"
        className="mb-10"
        onValueChange={handleChange}
      />

      <div>Ghost</div>
      <Select options={baseOptions} placeholder="Select country" preset="ghost" />
    </div>
  );
};

type SelectListItemProps = {
  label: string;
  description?: string;
  value: string;
  disabled?: boolean;
  shortcut?: ShortcutProps['symbols'];
  helperText?: string;
  IconSuffix?: React.ElementType;
  avatarSrc?: string;
  IconPrefix?: React.ElementType;
};

const SelectTrigger: SelectProps<Record<string, unknown>>['Trigger'] = ({ size, hasError }) => (
  <div className="flex grow justify-between pr-2">
    <span
      className={cn(
        'pr-4',
        size === 'lg' ? 'typography-label-md' : 'typography-label-sm',
        hasError ? 'text-dynamic-text-danger-default' : 'text-static-text-subtle',
      )}
    >
      From
    </span>
    <Select.Value placeholder="Pick country" />
  </div>
);

const SelectListItem = (option: SelectListItemProps) => {
  return (
    <Select.ItemContainer key={option.value} value={option.value} disabled={option.disabled}>
      {(option.avatarSrc || option.IconPrefix) && (
        <ListItem.Prefix>
          {option.avatarSrc && <Avatar size="xs" src={option.avatarSrc} />}
          {option.IconPrefix && <option.IconPrefix className="h-6 w-6" />}
        </ListItem.Prefix>
      )}
      <ListItem.Content>
        <ListItem.Label>
          <Select.ItemText>{option.label}</Select.ItemText>
        </ListItem.Label>
        {option.description && <ListItem.Description>{option.description}</ListItem.Description>}
      </ListItem.Content>
      <ListItem.Suffix disabled={option.disabled}>
        {option.helperText && <ListItem.HelperText>{option.helperText}</ListItem.HelperText>}
        {option.shortcut && <Shortcut symbols={option.shortcut} />}
        {option.IconSuffix && <option.IconSuffix />}
        <Select.ItemIndicator>
          <IconCheck className="h-5 w-5" />
        </Select.ItemIndicator>
      </ListItem.Suffix>
    </Select.ItemContainer>
  );
};

export const MoreComplexSelect = () => {
  const options: SelectListItemProps[] = [
    {
      IconPrefix: IconBugReport,
      label: 'Poland ❤',
      description: 'Poland ❤ description',
      value: 'poland',
      IconSuffix: IconArrowRight,
    },
    {
      avatarSrc:
        'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80',
      label: 'USA',
      description: 'USA description',
      value: 'usa',
    },
    {
      avatarSrc:
        'https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?&w=128&h=128&dpr=2&q=80',
      label: 'Germany',
      description: 'Germany description',
      value: 'germany',
      shortcut: ['Command', 'Shift'],
      helperText: 'John Doe',
    },
    {
      label: 'Canada',
      description: 'Canada description',
      value: 'canada',
      disabled: true,
      helperText: 'Helper text',
      shortcut: ['Option', 'R'],
    },
    {
      label: 'UK',
      description: 'UK description',
      value: 'uk',
    },
  ];

  return (
    <div>
      <div className="typography-body-md mb-10">
        How to use this component in new project:
        <ol className="list-decimal pl-6">
          <li>adjust select item inside Select.tsx component to match most cases</li>
          <li>
            if there is still more specific select
            <ol className="list-disc pl-4">
              <li>pass Item in this specific scenario as it is in this story</li>
              <li>or create new Select component with adjusted Item</li>
            </ol>
          </li>
        </ol>
      </div>

      <div className="w-96">
        <Select size="lg" options={options} Item={SelectListItem} Trigger={SelectTrigger} />

        <Select
          size="lg"
          options={options}
          Item={SelectListItem}
          Trigger={SelectTrigger}
          className="mt-8"
          hasError
        />
      </div>
    </div>
  );
};

export const SelectFields = () => {
  return (
    <div className="flex gap-10">
      <div className="flex w-80 flex-col gap-10">
        <SelectField
          size="sm"
          options={baseOptions}
          label="Pick your country (sm)"
          placeholder="Select an option"
          helperText="Helper text"
        />
        <SelectField
          size="md"
          options={baseOptions}
          label="Pick your country (md)"
          placeholder="Select an option"
          helperText="Helper text"
        />
        <SelectField
          size="lg"
          options={baseOptions}
          label="Pick your country (lg)"
          placeholder="Select an option"
          helperText="Helper text"
        />
      </div>
      <div className="flex w-80 flex-col gap-10">
        <SelectField
          size="sm"
          options={baseOptions}
          label="Pick your country (sm)"
          placeholder="Select an option"
          error="Error message"
        />
        <SelectField
          size="md"
          options={baseOptions}
          label="Pick your country (md)"
          placeholder="Select an option"
          error="Error message"
        />
        <SelectField
          size="lg"
          options={baseOptions}
          label="Pick your country (lg)"
          placeholder="Select an option"
          error="Error message"
        />
      </div>
    </div>
  );
};

export const Uncontrolled = () => {
  const onChange = (v: string) => {
    console.log('new value', v);
  };

  return (
    <Select
      options={baseOptions}
      placeholder="Select country"
      className="mb-10"
      onValueChange={onChange}
    />
  );
};

export const UncontrolledWithDefaultValue = () => {
  const onChange = (v: string) => {
    console.log('new value', v);
  };

  return (
    <Select
      options={baseOptions}
      placeholder="Select country"
      className="mb-10"
      onValueChange={onChange}
      defaultValue="poland"
    />
  );
};

export const Controlled = () => {
  const [value, setValue] = useState<string>(baseOptions[0].value);

  return (
    <Select
      options={baseOptions}
      placeholder="Select country"
      className="mb-10"
      value={value}
      onValueChange={setValue}
    />
  );
};

export const Clearable = () => {
  const [value, setValue] = useState<string>(baseOptions[0].value);

  return (
    <div>
      <Select
        options={baseOptions}
        placeholder="Select country"
        className="mb-10"
        value={value}
        onValueChange={setValue}
      />

      <Button onClick={() => setValue('')}>Reset select value</Button>
    </div>
  );
};
