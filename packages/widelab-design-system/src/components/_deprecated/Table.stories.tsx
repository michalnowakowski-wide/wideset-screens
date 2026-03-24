import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../avatar/Avatar';
import { Badge } from '../badge/Badge';
import { Table } from './Table';

const meta = {
  title: 'Components (Deprecated)/Table',
  tags: ['autodocs'],
  component: Table,
  argTypes: {},
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.Header>Project Name</Table.Header>
          <Table.Header>Status</Table.Header>
          <Table.Header>Deadline</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Redesign Website</Table.Cell>
          <Table.Cell>Ongoing</Table.Cell>
          <Table.Cell>2024-05-30</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Launch Mobile App</Table.Cell>
          <Table.Cell>Finished</Table.Cell>
          <Table.Cell>2024-06-15</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const Alignment: Story = {
  render: () => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.Header minWidth={300}>Project Name</Table.Header>
          <Table.Header minWidth={100}>Status</Table.Header>
          <Table.Header minWidth={300} align="right">
            Deadline
          </Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Redesign Website</Table.Cell>
          <Table.Cell>Ongoing</Table.Cell>
          <Table.Cell align="right">2024-05-30</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Launch Mobile App</Table.Cell>
          <Table.Cell>Finished</Table.Cell>
          <Table.Cell align="right">2024-06-15</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const Placement: Story = {
  render: () => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.Header>Project Name</Table.Header>
          <Table.Header>Status</Table.Header>
          <Table.Header align="right">Deadline</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>
            <div>
              <p>Really</p>
              <p>Tall</p>
              <p>Content</p>
            </div>
          </Table.Cell>
          <Table.Cell placement="bottom">Ongoing</Table.Cell>
          <Table.Cell align="right" placement="top">
            2024-05-30
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>
            <div>
              <p>Normal Content</p>
            </div>
          </Table.Cell>
          <Table.Cell placement="bottom">Ongoing</Table.Cell>
          <Table.Cell align="right" placement="top">
            2024-05-30
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const Density: Story = {
  render: () => (
    <div className="flex w-full items-start gap-4">
      <Table density="compact">
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table density="spacious">
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  ),
};

export const Separator: Story = {
  render: () => (
    <div className="flex w-full items-start gap-4">
      <Table separated>
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
      <Table striped>
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  ),
};

export const FlushMargin: Story = {
  render: () => (
    <Table flushMargin>
      <Table.Head>
        <Table.Row>
          <Table.Header>Project Name</Table.Header>
          <Table.Header>Status</Table.Header>
          <Table.Header>Deadline</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Redesign Website</Table.Cell>
          <Table.Cell>Ongoing</Table.Cell>
          <Table.Cell>2024-05-30</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Launch Mobile App</Table.Cell>
          <Table.Cell>Finished</Table.Cell>
          <Table.Cell>2024-06-15</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const Complex: Story = {
  render: () => (
    <Table>
      <Table.Head>
        <Table.Row>
          <Table.Header minWidth={300}>Project Name</Table.Header>
          <Table.Header>Status</Table.Header>
          <Table.Header>Team Leader</Table.Header>
          <Table.Header>Deadline</Table.Header>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row>
          <Table.Cell>
            <div className="flex flex-col">
              <p>Redesign Website</p>
              <p className="text-static-text-subtle typography-caption-sm">Description</p>
            </div>
          </Table.Cell>
          <Table.Cell>
            <Badge emphasis="low">Ongoing</Badge>
          </Table.Cell>
          <Table.Cell>
            <Avatar />
            Ana B
          </Table.Cell>
          <Table.Cell>
            <p className="text-static-text-subtle">2024-05-30</p>
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>
            <div className="flex flex-col">
              <p>Redesign Website</p>
              <p className="text-static-text-subtle typography-caption-sm">Description</p>
            </div>
          </Table.Cell>
          <Table.Cell>
            <Badge emphasis="low">Ongoing</Badge>
          </Table.Cell>
          <Table.Cell>
            <Avatar />
            Ana B
          </Table.Cell>
          <Table.Cell>
            <p className="text-static-text-subtle">2024-05-30</p>
          </Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>
            <div className="flex flex-col">
              <p>Redesign Website</p>
              <p className="text-static-text-subtle typography-caption-sm">Description</p>
            </div>
          </Table.Cell>
          <Table.Cell>
            <Badge emphasis="low">Ongoing</Badge>
          </Table.Cell>
          <Table.Cell>
            <Avatar />
            Ana B
          </Table.Cell>
          <Table.Cell>
            <p className="text-static-text-subtle">2024-05-30</p>
          </Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};

export const Overrides: Story = {
  render: () => (
    <div className="w-full">
      <Table density="spacious" align="center">
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row density="compact">
            <Table.Cell flushMargin align="left">
              Launch Mobile App
            </Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell align="right">overriden</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  ),
};

export const StickyHeader: Story = {
  render: () => (
    <div className="h-44 overflow-y-scroll">
      <Table stickyHeader>
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Launch Mobile App</Table.Cell>
            <Table.Cell>Finished</Table.Cell>
            <Table.Cell>2024-06-15</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  ),
};

export const StickyColumn: Story = {
  render: () => (
    <div className="w-96 overflow-x-scroll">
      <Table stickyColumn className="w-[600px]">
        <Table.Head>
          <Table.Row>
            <Table.Header>Project Name</Table.Header>
            <Table.Header>Status</Table.Header>
            <Table.Header>Deadline</Table.Header>
            <Table.Header>Column 1</Table.Header>
            <Table.Header>Column 2</Table.Header>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
            <Table.Cell>Data 1</Table.Cell>
            <Table.Cell>Data 2</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
            <Table.Cell>Data 1</Table.Cell>
            <Table.Cell>Data 2</Table.Cell>
          </Table.Row>
          <Table.Row>
            <Table.Cell>Redesign Website</Table.Cell>
            <Table.Cell>Ongoing</Table.Cell>
            <Table.Cell>2024-05-30</Table.Cell>
            <Table.Cell>Data 1</Table.Cell>
            <Table.Cell>Data 2</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>
    </div>
  ),
};
