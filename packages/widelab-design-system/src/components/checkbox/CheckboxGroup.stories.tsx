import { Meta, StoryObj } from '@storybook/react-vite';

import { Checkbox } from './Checkbox';
import { CheckboxGroup } from './CheckboxGroup';

const meta = {
  title: 'Components/Checkbox/CheckboxGroup',
  tags: ['autodocs'],
  component: CheckboxGroup,
  argTypes: {
    orientation: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      table: {
        type: { summary: "'horizontal' | 'vertical'" },
        defaultValue: { summary: "'vertical'" },
      },
    },
    children: {
      control: false,
      description: 'The children of the checkbox group',
      table: {
        type: { summary: 'React.ReactNode' },
      },
    },
  },
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const GroupVertical: Story = {
  render: (args) => (
    <Checkbox.Group {...args}>
      <Checkbox label="Option 1" description="Description of option 1" />
      <Checkbox label="Option 2" description="Description of option 2" />
      <Checkbox label="Option 3" description="Description of option 3" />
    </Checkbox.Group>
  ),
  args: {
    orientation: 'vertical',
  },
};

export const GroupHorizontal: Story = {
  render: () => (
    <CheckboxGroup orientation="horizontal">
      <Checkbox label="Option 1" description="Description of option 1" />
      <Checkbox label="Option 2" description="Description of option 2" />
      <Checkbox label="Option 3" description="Description of option 3" />
    </CheckboxGroup>
  ),
};

export const WithChildrenVariants = () => (
  <CheckboxGroup>
    <Checkbox id="checkbox-cd-1" disabled>
      <Checkbox.Label htmlFor="checkbox-cd-1">Checkbox 1 (disabled)</Checkbox.Label>
      <Checkbox.Description>This checkbox is disabled</Checkbox.Description>
    </Checkbox>
    <Checkbox id="checkbox-cd-2" variant="danger" defaultChecked>
      <Checkbox.Label htmlFor="checkbox-cd-2">Checkbox 2 (danger)</Checkbox.Label>
      <Checkbox.Description>This checkbox is checked</Checkbox.Description>
    </Checkbox>
    <Checkbox id="checkbox-cd-3" checked="indeterminate">
      <Checkbox.Label htmlFor="checkbox-cd-3">Checkbox 3 (indeterminate)</Checkbox.Label>
      <Checkbox.Description>This checkbox is in indeterminate state</Checkbox.Description>
    </Checkbox>
    <Checkbox id="checkbox-cd-4">
      <Checkbox.Label htmlFor="checkbox-cd-4">Checkbox 4</Checkbox.Label>
      <Checkbox.Description>This checkbox is available</Checkbox.Description>
    </Checkbox>
  </CheckboxGroup>
);
