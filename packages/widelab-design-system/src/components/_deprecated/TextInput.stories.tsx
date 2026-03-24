import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconArrowDown, IconCalendar, IconCopy, IconDownload, IconSearch } from 'src/icons';

import { Button } from './button/Button';
import { NumberInput } from './NumberInput';
import { TextInput, TextInputProps } from './TextInput';

const sizes: TextInputProps['size'][] = ['sm', 'md', 'lg'];

const meta = {
  title: 'Components (Deprecated)/TextInput',
  tags: ['autodocs'],
  component: TextInput,
  argTypes: {
    size: {
      control: 'select',
      options: sizes,
    },
  },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="max-w-xs">
      <TextInput {...args} />
    </div>
  ),
  args: {
    disabled: false,
    hasError: false,
    size: 'md',
    placeholder: 'Input...',
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      {sizes.map((size) => (
        <div key={size} className="flex flex-col gap-4">
          <TextInput placeholder="Disabled" disabled size={size} />
          <TextInput placeholder="Error" hasError size={size} />
          <TextInput placeholder="Placeholder" size={size} />
          <TextInput placeholder="Ghost" size={size} preset="ghost" />
          <TextInput placeholder="Placeholder" defaultValue="Value" size={size} />

          <TextInput size={size}>
            <TextInput.Prefix>$</TextInput.Prefix>
            <TextInput.Input placeholder="Prefix and Suffix" />
            <TextInput.Suffix>
              <TextInput.Icon Icon={IconDownload} />
            </TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix>$</TextInput.Prefix>
            <TextInput.Input placeholder="Prefix" />
          </TextInput>

          <TextInput size={size}>
            <TextInput.Input placeholder="Date Picker" />
            <TextInput.Suffix>
              <TextInput.Icon Icon={IconCalendar} />
            </TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Input placeholder="Start typing here..." />
            <TextInput.Suffix contained compact>
              <TextInput.IconButton
                Icon={IconCopy}
                onClick={() => {
                  console.log('copy clicked');
                }}
              />
            </TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix contained>https://</TextInput.Prefix>
            <TextInput.Input placeholder="ex. widelab-design-system" />
            <TextInput.Suffix compact>
              <TextInput.IconButton
                Icon={IconCopy}
                onClick={() => {
                  console.log('copy clicked');
                }}
              />
            </TextInput.Suffix>
            <TextInput.Suffix contained>.com</TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix contained>https://</TextInput.Prefix>
            <TextInput.Input defaultValue="widelab-design-system" />
            <TextInput.Suffix compact contained>
              <TextInput.IconButton
                Icon={IconCopy}
                onClick={() => {
                  console.log('copy clicked');
                }}
              />
            </TextInput.Suffix>
            <TextInput.Suffix contained>.com</TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix>https://</TextInput.Prefix>
            <TextInput.Input placeholder="widelab" />
            <TextInput.Suffix>.co</TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix>$</TextInput.Prefix>
            <TextInput.Input placeholder="1.500" />
            <TextInput.Suffix>USD</TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Input placeholder="This is just an example" />
            <TextInput.Suffix>{`\u2318`} K</TextInput.Suffix>
          </TextInput>

          <TextInput size={size}>
            <TextInput.Prefix contained compact>
              <TextInput.Button>
                All categories
                <Button.Icon Icon={IconArrowDown} />
              </TextInput.Button>
            </TextInput.Prefix>
            <TextInput.Prefix>
              <TextInput.Icon Icon={IconSearch} />
            </TextInput.Prefix>
            <TextInput.Input placeholder="Start typing to search..." />
          </TextInput>

          <TextInput size={size}>
            <TextInput.Input placeholder="Start typing to search..." />
            <TextInput.Suffix>
              <TextInput.Icon Icon={IconSearch} />
            </TextInput.Suffix>
            <TextInput.Suffix contained compact>
              <TextInput.Button>
                All categories
                <Button.Icon Icon={IconArrowDown} />
              </TextInput.Button>
            </TextInput.Suffix>
          </TextInput>

          <NumberInput placeholder="Number input (has its own story too)" size={size} />
        </div>
      ))}
    </div>
  ),
};
