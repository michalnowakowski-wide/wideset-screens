import { Meta } from '@storybook/react-vite';

import { FieldLabel } from './FieldLabel';

export default {
  title: 'Components (Deprecated)/FieldLabel',
  component: FieldLabel,
  tags: ['autodocs'],
} as Meta;

export const Default = () => <FieldLabel>Field label</FieldLabel>;

export const AllVariants = () => (
  <div className="flex w-64 flex-col gap-4">
    <FieldLabel>Field label</FieldLabel>
    <FieldLabel required>Field label</FieldLabel>
    <FieldLabel optional>Field label</FieldLabel>
    <FieldLabel required tooltip="This field is required">
      Field label
    </FieldLabel>
    <FieldLabel optional tooltip="Lorem ipsum dolor sit, amet consectetur adipisicing elit.">
      Field label
    </FieldLabel>
    <FieldLabel
      required
      tooltip="This field is required"
      link={<FieldLabel.Link onClick={() => console.log('clicked')}>Click me</FieldLabel.Link>}
    >
      Field label
    </FieldLabel>
    <FieldLabel
      required
      tooltip="This field is required"
      link={<FieldLabel.Link onClick={() => console.log('clicked')}>Click me</FieldLabel.Link>}
      charactersLimit={100}
    >
      Field label
    </FieldLabel>
  </div>
);
