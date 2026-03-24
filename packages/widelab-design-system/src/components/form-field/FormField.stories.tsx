import { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button/Button';
import { Checkbox } from '../checkbox/Checkbox';
import { Radio } from '../radio/Radio';
import { TextInput } from '../text-input/TextInput';
import { FormField } from './FormField';

const meta = {
  title: 'Form/FormField',
  tags: ['autodocs'],
  component: FormField,
  argTypes: {
    variant: {
      control: { type: 'radio' },
      options: ['vertical', 'horizontal'],
      description: 'Layout variant of the form field.',
    },
    className: {
      control: 'text',
      description: 'Additional classes added to the root element.',
    },
    WrapperComponent: {
      control: { type: 'radio' },
      options: ['div', 'fieldset'],
      description: 'HTML element used for the root wrapper.',
    },
    errorText: {
      control: 'text',
      description: 'Error text shown below the field content. Overrides helperText when defined.',
    },
    helperText: {
      control: 'text',
      description: 'Default helper text shown below the field content.',
    },
    helperTextId: {
      control: false,
      table: { disable: true },
      description: 'Optional id assigned to the helper text element.',
    },
    children: {
      control: false,
      table: { disable: true },
      description: 'Field control rendered inside the form field.',
    },
    label: {
      control: 'text',
      description: 'Field label content.',
    },
    required: {
      control: 'boolean',
      description: 'Marks label as required.',
    },
    suffix: {
      control: 'text',
      description: 'Optional text displayed next to label.',
    },
  },
} satisfies Meta<typeof FormField>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-xs">
      <FormField {...args} />
    </div>
  ),
  args: {
    label: 'Label',
    children: <TextInput id="text-input" />,
    htmlFor: 'text-input',
    variant: 'vertical',
    WrapperComponent: 'div',
    helperText: 'Helper text',
    errorText: '',
    helperTextId: '',
  },
};

export const ErrorState: Story = {
  render: (args) => (
    <div className="max-w-xs">
      <FormField {...args} />
    </div>
  ),
  args: {
    label: 'Email',
    children: <TextInput id="email-input" placeholder="name@company.com" variant="danger" />,
    htmlFor: 'email-input',
    errorText: 'Invalid email address',
  },
};

export const Horizontal: Story = {
  render: (args) => (
    <div className="max-w-3xl">
      <FormField {...args} />
    </div>
  ),
  args: {
    variant: 'horizontal',
    label: 'Domain',
    htmlFor: 'domain-input',
    helperText: 'Enter your company domain',
    children: (
      <TextInput>
        <TextInput.Prefix>https://</TextInput.Prefix>
        <TextInput.Input id="domain-input" placeholder="widelab" />
        <TextInput.Suffix>.co</TextInput.Suffix>
      </TextInput>
    ),
  },
};

export const RadioBasic: Story = {
  render: (args) => (
    <div className="max-w-md">
      <FormField {...args} />
    </div>
  ),
  args: {
    label: 'Payment method',
    helperText: 'Select one option',
    children: (
      <Radio.Group>
        <Radio value="card" label="Card" />
        <Radio value="bank-transfer" label="Bank transfer" />
      </Radio.Group>
    ),
  },
};

export const CheckboxBasic: Story = {
  render: (args) => (
    <div className="max-w-md">
      <FormField {...args} />
    </div>
  ),
  args: {
    label: 'Agreements',
    helperText: 'Accept if you agree',
    children: <Checkbox label="I accept terms and conditions" />,
  },
};

export const Custom: Story = {
  render: (args) => (
    <div className="max-w-md">
      <FormField {...args} />
    </div>
  ),
  args: {
    label: 'Actions',
    helperText: 'FormField can wrap custom content, not only classic inputs.',
    children: (
      <div className="flex flex-wrap items-center gap-3">
        <Button>Approve</Button>
        <Button preset="ghost">Reject</Button>
      </div>
    ),
  },
};

// TODO: Add stories for upcoming form components: FileUpload, TextArea, Calendar etc
