import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Pagination } from './Pagination';
import { PaginationProps } from './Pagination.types';

const types: PaginationProps['type'][] = ['numbers', 'overflow'];

const meta = {
  title: 'Components/Pagination',
  tags: ['autodocs'],
  component: Pagination,
  argTypes: {
    type: {
      control: { type: 'radio' },
      options: types,
      description: 'Pagination presentation mode: number buttons or overflow navigation.',
      table: {
        type: { summary: '"numbers" | "overflow"' },
        defaultValue: { summary: 'numbers' },
      },
    },
    pagesCount: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Total number of pages available. Must be greater than or equal to 1.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    maxVisiblePages: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Maximum amount of pages displayed.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '7' },
      },
    },
    rowsPerPageOptions: {
      control: { type: 'object' },
      description: 'Rows-per-page options. Pass false to hide rows-per-page section entirely.',
      table: {
        type: { summary: 'number[] | false' },
        defaultValue: { summary: 'false' },
      },
    },
    activePage: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Controlled active page value.',
      table: {
        type: { summary: 'number' },
      },
    },
    defaultActivePage: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Initial active page in uncontrolled mode.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    onChangeActivePage: {
      action: 'active page changed',
      description: 'Called when active page changes.',
      table: {
        type: { summary: '(page: number) => void' },
      },
    },
    itemsPerPage: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Controlled rows-per-page value.',
      table: {
        type: { summary: 'number' },
      },
    },
    defaultItemsPerPage: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Initial rows-per-page value in uncontrolled mode.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '10' },
      },
    },
    onChangeItemsPerPage: {
      action: 'items per page changed',
      description: 'Called when rows-per-page selection changes.',
      table: {
        type: { summary: '(itemsPerPage: number) => void' },
      },
    },
    rowsPerPageLabel: {
      control: { type: 'text' },
      description: 'Visible label for rows-per-page section.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Rows per page' },
      },
    },
    prevLabel: {
      control: { type: 'text' },
      description: 'Visible previous button label in overflow mode.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Prev' },
      },
    },
    nextLabel: {
      control: { type: 'text' },
      description: 'Visible next button label in overflow mode.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Next' },
      },
    },
    ofLabel: {
      control: { type: 'text' },
      description: 'Visible label shown before total pages in overflow mode.',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'of' },
      },
    },
    className: {
      control: { type: 'text' },
      description: 'Additional CSS classes for pagination root element.',
      table: {
        type: { summary: 'string' },
      },
    },
    children: {
      control: false,
      description:
        'Custom composition slots. When provided, default layout is replaced by children.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

const PaginationTemplate = (args: PaginationProps) => {
  const [activePage, setActivePage] = useState(args?.activePage);

  return <Pagination {...args} activePage={activePage} onChangeActivePage={setActivePage} />;
};

export const Default: Story = {
  render: (args) => <PaginationTemplate {...args} />,
  args: {
    pagesCount: 3,
    activePage: 2,
    rowsPerPageOptions: [5, 10, 20],
  },
};

export const Overflow = () => (
  <PaginationTemplate
    type="overflow"
    pagesCount={10}
    activePage={3}
    rowsPerPageOptions={[5, 10, 20]}
    defaultItemsPerPage={10}
  />
);

export const WithoutOverflow = () => (
  <PaginationTemplate pagesCount={10} rowsPerPageOptions={false} />
);

export const WithOverflowAndRowsPerPage = () => (
  <PaginationTemplate pagesCount={10} activePage={10} rowsPerPageOptions={[5, 10, 20]} />
);

const CompositionRender = (args: PaginationProps) => {
  const [activePage, setActivePage] = useState(5);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  return (
    <div className="flex flex-col gap-14">
      <Pagination
        {...args}
        pagesCount={20}
        rowsPerPageOptions={[5, 10, 20]}
        activePage={activePage}
        itemsPerPage={itemsPerPage}
        onChangeActivePage={setActivePage}
        onChangeItemsPerPage={setItemsPerPage}
      >
        <Pagination.RowsPerPage />
        <Pagination.Numbers />
      </Pagination>

      <Pagination
        {...args}
        pagesCount={20}
        rowsPerPageOptions={[5, 10, 20]}
        activePage={activePage}
        itemsPerPage={itemsPerPage}
        onChangeActivePage={setActivePage}
        onChangeItemsPerPage={setItemsPerPage}
      >
        <Pagination.RowsPerPage />
        <Pagination.Overflow />
      </Pagination>
    </div>
  );
};

export const Composition: Story = {
  render: (args) => <CompositionRender {...args} />,
};

// TODO: Add stories for upcoming Table component
