import { Meta, StoryObj } from '@storybook/react-vite';
import { IconCalendar, IconInfo, IconWarning } from 'src/icons';

import { Breadcrumbs } from './Breadcrumbs';
import { BreadcrumbsProps } from './Breadcrumbs.types';

const separators: Array<BreadcrumbsProps['separator']> = ['slash', 'arrow', false];

const meta = {
  title: 'Components/Breadcrumbs',
  tags: ['autodocs'],
  argTypes: {
    separator: {
      control: 'select',
      options: separators,
      description: 'The separator to display between breadcrumb items',
      table: { defaultValue: { summary: 'slash' }, type: { summary: "'slash' | 'arrow' | false" } },
    },
  },
} satisfies Meta<typeof Breadcrumbs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item>
        <IconInfo />
        Page 1
      </Breadcrumbs.Item>
      <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
      <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
};

export const WithRoutingLinks: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Use asChild on Breadcrumbs.Item to render a custom link.',
      },
    },
  },
  render: (args) => (
    <Breadcrumbs {...args}>
      <Breadcrumbs.Item asChild>
        <a href="/" className="flex items-center gap-4">
          <IconWarning />
          Page 1
        </a>
      </Breadcrumbs.Item>
      <Breadcrumbs.Item asChild>
        <a href="/" className="flex items-center gap-4">
          <IconInfo />
        </a>
      </Breadcrumbs.Item>
      <Breadcrumbs.Item asChild>
        <a href="/" className="flex items-center gap-4">
          <IconCalendar />
          Page 3
        </a>
      </Breadcrumbs.Item>
    </Breadcrumbs>
  ),
};

export const Composable: Story = {
  render: (args) => (
    <Breadcrumbs {...args} separator={false}>
      <Breadcrumbs.Divider>/</Breadcrumbs.Divider>
      <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
      <Breadcrumbs.Divider>/</Breadcrumbs.Divider>
      <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
      <Breadcrumbs.Divider>/</Breadcrumbs.Divider>
      <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
    </Breadcrumbs>
  ),
};
