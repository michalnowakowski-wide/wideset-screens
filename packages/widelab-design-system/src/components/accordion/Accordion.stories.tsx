import { Meta, StoryObj } from '@storybook/react-vite';
import { IconBugReport } from 'src/icons';

import { Accordion } from './Accordion';
import { AccordionProps } from './Accordion.types';

const meta = {
  title: 'Components/Accordion',
  tags: ['autodocs'],
  component: Accordion,
  argTypes: {
    contained: {
      control: 'boolean',
      description: 'Whether the accordion items are contained in separate cards',
    },
    type: {
      control: 'radio',
      options: ['single', 'multiple'],
      description: 'Whether only one or multiple items can be open at once',
    },
    collapsible: {
      control: 'boolean',
      description: 'Whether accordion items can be collapsed',
      if: { arg: 'type', eq: 'single' },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the accordion is disabled',
    },
    defaultValue: {
      control: 'text',
      description: 'The value of the item to expand when initially rendered (uncontrolled)',
    },
    value: {
      control: 'text',
      description: 'The controlled value of the item to expand',
    },
    onValueChange: {
      action: 'onValueChange',
      description: 'Event handler called when the expanded state of an item changes',
    },
    dir: {
      control: 'radio',
      options: ['ltr', 'rtl'],
      description: 'The reading direction of the accordion',
    },
    asChild: {
      table: {
        disable: true,
      },
    },
  },
} satisfies Meta<typeof Accordion>;

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  render: (args: AccordionProps) => (
    <div className="w-full max-w-md">
      <Accordion {...args}>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>

          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>

        <Accordion.Item value="item-3">
          <Accordion.Trigger>Item 3</Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  ),
  args: {
    contained: false,
    type: 'single',
    collapsible: true,
    disabled: false,
    defaultValue: 'item-1',
  },
};

export const Contained = () => (
  <div className="w-full max-w-md">
    <Accordion type="single" collapsible defaultValue="item-1" contained>
      <Accordion.Item value="item-1">
        <Accordion.Trigger>Item 1</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-2">
        <Accordion.Trigger>Item 2</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-3">
        <Accordion.Trigger>Item 3</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  </div>
);

export const WithIcon = () => (
  <div className="flex gap-8">
    <div className="w-full max-w-md">
      <Accordion type="single" collapsible defaultValue="item-1" contained>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 1
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 2
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-3">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 3
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
    <div className="w-full max-w-md">
      <Accordion type="single" collapsible defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 1
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 2
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-3">
          <Accordion.Trigger>
            <Accordion.Icon icon={IconBugReport} />
            Item 3
          </Accordion.Trigger>
          <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
        </Accordion.Item>
      </Accordion>
    </div>
  </div>
);

export const WithTitle = () => (
  <div className="w-full max-w-md">
    <Accordion type="single" collapsible defaultValue="item-1" contained>
      <Accordion.Item value="item-1">
        <Accordion.Trigger>
          <div className="flex flex-col">
            <Accordion.Title>Title 1</Accordion.Title>
            <Accordion.Caption>Caption 1</Accordion.Caption>
          </div>
        </Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item-2">
        <Accordion.Trigger>
          <div className="flex flex-col">
            <Accordion.Title>Title 2</Accordion.Title>
            <Accordion.Caption>Caption 2</Accordion.Caption>
          </div>
        </Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
      <Accordion.Item value="item-3">
        <Accordion.Trigger>
          <div className="flex flex-col">
            <Accordion.Title>Title 3</Accordion.Title>
            <Accordion.Caption>Caption 3</Accordion.Caption>
          </div>
        </Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  </div>
);

export const Disabled = () => (
  <div className="w-full max-w-md">
    <Accordion type="single" collapsible defaultValue="item-2" contained>
      <Accordion.Item value="item-1" disabled>
        <Accordion.Trigger>Item 1</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-2">
        <Accordion.Trigger>Item 2</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-3">
        <Accordion.Trigger>Item 3</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  </div>
);

export const Multiple = () => (
  <div className="w-full max-w-md">
    <Accordion type="multiple" contained>
      <Accordion.Item value="item-1">
        <Accordion.Trigger>Item 1</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-2">
        <Accordion.Trigger>Item 2</Accordion.Trigger>

        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-3">
        <Accordion.Trigger>Item 3</Accordion.Trigger>
        <Accordion.Content>Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  </div>
);

export const StateStyling = () => (
  <div className="w-full max-w-md">
    <Accordion defaultValue="item-1" collapsible type="single" contained>
      <Accordion.Item value="item-1">
        <Accordion.Trigger className="group-hover/item:bg-static-subtle radix-state-open:bg-dynamic-primary-default radix-state-open:text-white">
          Item 1
        </Accordion.Trigger>
        <Accordion.Content className="pt-8">Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-2">
        <Accordion.Trigger className="group-hover/item:bg-static-subtle radix-state-open:bg-dynamic-danger-default radix-state-open:text-white">
          Item 2
        </Accordion.Trigger>
        <Accordion.Content className="pt-8">Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>

      <Accordion.Item value="item-3">
        <Accordion.Trigger className="group-hover/item:bg-static-subtle radix-state-open:bg-dynamic-success-default radix-state-open:text-white">
          Item 3
        </Accordion.Trigger>
        <Accordion.Content className="pt-8">Lorem ipsum dolor sit amet</Accordion.Content>
      </Accordion.Item>
    </Accordion>
  </div>
);
