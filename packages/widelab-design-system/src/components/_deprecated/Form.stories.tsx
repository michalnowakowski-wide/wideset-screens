import type { Meta } from '@storybook/react-vite';
import { FormField } from 'src/components/form-field/FormField';
import { formatDateToISOString } from 'src/logic/date';

import { MultiSelect } from '../multi-select/MultiSelect';
import { DatePicker } from './DatePicker';
import { NumberField } from './NumberField';
import { SelectField } from './select/SelectField';
import { TextareaField } from './TextareaField';
import { TextField } from './TextField';

const meta = {
  title: 'Components (Deprecated)/Form',
  tags: ['autodocs'],
} satisfies Meta;

export default meta;

const OPTIONS = [
  { label: 'nextjs', value: 'Nextjs' },
  { label: 'Vite', value: 'vite' },
  { label: 'Nuxt', value: 'nuxt' },
  { label: 'Vue', value: 'vue' },
  { label: 'Remix', value: 'remix' },
];

export const Default = () => {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Name" placeholder="Name" />

      <TextareaField label="Description" placeholder="Description" />

      <SelectField label="Technology" placeholder="Technology" options={OPTIONS} />

      <NumberField label="Count" placeholder="Count" />

      <FormField label="Tech">
        <MultiSelect placeholder="Tech" options={OPTIONS} />
      </FormField>

      <FormField label="Birthday">
        <DatePicker placeholder="Birthday" />
      </FormField>

      <FormField label="Holidays">
        <DatePicker mode="range" placeholder="Holidays" />
      </FormField>
    </div>
  );
};
export const MoreStates = () => {
  return (
    <div className="flex flex-col gap-4">
      <TextField label="Name" placeholder="Name" />
      <TextField label="Name" placeholder="Name" errorText="This field is required" required />
      <TextField label="Name" placeholder="Name" disabled />
      <TextField label="Name" placeholder="Name" defaultValue="John" disabled />

      <TextareaField label="Description" placeholder="Description" />
      <TextareaField
        label="Description"
        placeholder="Description"
        errorText="This field is required"
        required
      />
      <TextareaField label="Description" placeholder="Description" disabled />
      <TextareaField
        label="Description"
        placeholder="Description"
        defaultValue="Lorem ipsum"
        disabled
      />

      <SelectField label="Technology" placeholder="Technology" options={OPTIONS} />
      <SelectField
        label="Technology"
        placeholder="Technology"
        options={OPTIONS}
        errorText="This field is required"
        required
      />
      <SelectField label="Technology" placeholder="Technology" options={OPTIONS} disabled />
      <SelectField
        label="Technology"
        placeholder="Technology"
        options={OPTIONS}
        value={OPTIONS[1].value}
        disabled
      />

      <NumberField label="Count" placeholder="Count" />
      <NumberField label="Count" placeholder="Count" errorText="This field is required" required />
      <NumberField label="Count" placeholder="Count" disabled />
      <NumberField label="Count" placeholder="Count" defaultValue={20} disabled />

      <FormField label="Tech">
        <MultiSelect placeholder="Tech" options={OPTIONS} />
      </FormField>
      <FormField label="Tech" errorText="This field is required" required>
        <MultiSelect placeholder="Tech" options={OPTIONS} />
      </FormField>
      <FormField label="Tech">
        <MultiSelect placeholder="Tech" options={OPTIONS} disabled />
      </FormField>
      <FormField label="Tech">
        <MultiSelect
          placeholder="Tech"
          options={OPTIONS}
          disabled
          defaultValue={[OPTIONS[1].value, OPTIONS[2].value]}
        />
      </FormField>

      <FormField label="Birthday">
        <DatePicker placeholder="Birthday" />
      </FormField>
      <FormField label="Birthday" errorText="This field is required">
        <DatePicker placeholder="Birthday" hasError />
      </FormField>
      <FormField label="Birthday">
        <DatePicker placeholder="Birthday" disabled />
      </FormField>
      <FormField label="Birthday">
        <DatePicker
          placeholder="Birthday"
          disabled
          defaultSelected={formatDateToISOString(new Date())}
        />
      </FormField>

      <FormField label="Holidays">
        <DatePicker mode="range" placeholder="Holidays" />
      </FormField>
      <FormField label="Holidays" errorText="This field is required">
        <DatePicker mode="range" placeholder="Holidays" hasError />
      </FormField>
      <FormField label="Holidays">
        <DatePicker mode="range" placeholder="Holidays" disabled />
      </FormField>
      <FormField label="Holidays">
        <DatePicker
          mode="range"
          placeholder="Holidays"
          disabled
          defaultSelected={{ from: formatDateToISOString(new Date()) }}
        />
      </FormField>
    </div>
  );
};
