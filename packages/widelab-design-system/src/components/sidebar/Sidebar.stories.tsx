import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  IconArrowDown,
  IconArrowLeftRightLine,
  IconBarChartLine,
  IconBox3Line,
  IconDashboardFill,
  IconFileCopyLine,
  IconSecurePaymentLine,
  IconThumbnail,
  IconUser3Line,
  IconWalletLine,
} from 'src/icons';
import { cn } from 'src/lib/utils';

import { Avatar } from '../avatar/Avatar';
import { IconButton } from '../button/IconButton';
import { ProgressBar } from '../progress-bar/ProgressBar';
import { Sidebar } from './Sidebar';

const meta = {
  title: 'Components/Sidebar',
  tags: ['autodocs'],
  component: Sidebar,
  argTypes: {
    defaultCollapsed: {
      control: 'boolean',
      description: 'Whether the sidebar is collapsed by default (uncontrolled)',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    collapsed: {
      control: 'boolean',
      description: 'Whether the sidebar is collapsed (controlled)',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'undefined' },
      },
    },
    onCollapsedChange: {
      description: 'Callback fired when the collapsed state changes',
      table: {
        type: { summary: '(collapsed: boolean) => void' },
        defaultValue: { summary: 'undefined' },
      },
    },
    className: {
      description: 'Additional CSS classes',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'undefined' },
      },
    },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

type MenuItem = {
  icon: React.ElementType;
  label: string;
  active?: boolean;
};

export const Default: Story = {
  parameters: {
    docs: {
      description: {
        story: 'Use Sidebar.Root along with nested Sidebar.Section and Sidebar.Trigger.',
      },
    },
  },
  render: (args) => {
    const menuOneItems: MenuItem[] = [
      { icon: IconDashboardFill, label: 'Dashboard', active: true },
      { icon: IconWalletLine, label: 'Balances' },
      { icon: IconArrowLeftRightLine, label: 'Integrations' },
      { icon: IconUser3Line, label: 'Users' },
      { icon: IconBox3Line, label: 'Products' },
    ];

    const menuTwoItems: MenuItem[] = [
      { icon: IconSecurePaymentLine, label: 'Secure Payment' },
      { icon: IconFileCopyLine, label: 'Orders' },
      { icon: IconBarChartLine, label: 'Analytics' },
    ];

    const renderMenuItems = (items: MenuItem[], collapsed?: boolean) => (
      <div className="flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.label}
            className={cn(
              'rounded-control-lg flex h-14 cursor-pointer items-center gap-5 px-5 py-4 transition-colors',
              'hover:bg-dynamic-tertiary-alpha-strong-default hover:text-static-strong',
              'active:bg-dynamic-tertiary-alpha-strong-pressed active:text-static-strong',
              item.active
                ? 'text-static-strong bg-dynamic-tertiary-alpha-strong-default'
                : 'text-static-base',
            )}
          >
            <item.icon className="size-9" />
            {!collapsed && <span className="typography-label-strong-sm">{item.label}</span>}
          </div>
        ))}
      </div>
    );

    const menuTwoHeader = (
      <span className="typography-caption-strong-md text-static-subtle min-w-0 truncate px-5">
        Products
      </span>
    );

    return (
      <div className="bg-static-background border-dynamic-secondary-default flex h-screen w-full border">
        <Sidebar.Root {...args}>
          <Sidebar.Section
            expandedContent={
              <div className="flex items-center justify-between gap-7 py-3 pl-5">
                <IconThumbnail className="size-14" />
                <span className="typography-label-strong-sm text-dynamic-secondary-default flex-1">
                  Wideset
                </span>
                <Sidebar.Trigger />
              </div>
            }
            collapsedContent={
              <div className="flex items-center py-3">
                <Sidebar.Trigger />
              </div>
            }
            className="mb-7"
          />
          <Sidebar.Section
            expandedContent={
              <div className="rounded-control-lg border-dynamic-secondary-default flex items-center border py-8 pr-8 pl-12">
                <div className="flex flex-1 flex-col">
                  <span className="typography-label-strong-sm text-dynamic-secondary-default">
                    Widelab
                  </span>
                  <span className="typography-label-sm text-static-subtle">31 seats</span>
                </div>
                <IconButton icon={IconArrowDown} preset="ghost" size="md" />
              </div>
            }
            collapsedContent={
              <IconButton
                icon={IconArrowDown}
                preset="ghost"
                size="sm"
                className="border-dynamic-secondary-default border"
              />
            }
            className="mb-7"
          />
          <Sidebar.Section
            expandedContent={renderMenuItems(menuOneItems, false)}
            collapsedContent={renderMenuItems(menuOneItems, true)}
            className="mb-14"
          />
          <Sidebar.Section
            expandedContent={
              <div className="flex-1">
                <div className="flex flex-col gap-2">
                  {menuTwoHeader}
                  {renderMenuItems(menuTwoItems, false)}
                </div>
              </div>
            }
            collapsedContent={
              <div className="flex w-full min-w-0 flex-1 flex-col items-center">
                <div className="flex w-14 flex-col gap-2">
                  {menuTwoHeader}
                  {renderMenuItems(menuTwoItems, true)}
                </div>
              </div>
            }
          />
          <Sidebar.Section
            expandedContent={
              <div className="rounded-control-lg border-dynamic-secondary-default mb-7 flex items-center border p-9">
                <div className="flex flex-1 flex-col gap-5">
                  <div className="text-dynamic-secondary-default typography-label-strong-sm flex items-center justify-between">
                    <span>Onboarding</span>
                    <span>3/5</span>
                  </div>
                  <ProgressBar value={60} description="Fulfill personal information" />
                </div>
              </div>
            }
          />
          <Sidebar.Section
            expandedContent={
              <div className="flex items-center gap-5 px-5 py-3">
                <Avatar initials="AS" status="online" />
                <div className="flex flex-1 flex-col">
                  <span className="typography-label-strong-sm text-dynamic-secondary-default">
                    Adam Smith
                  </span>
                  <span className="typography-label-sm text-static-subtle">hello@wideset.co</span>
                </div>
                <IconButton icon={IconArrowDown} preset="ghost" />
              </div>
            }
            collapsedContent={
              <div className="py-3">
                <Avatar initials="AS" status="online" />
              </div>
            }
          />
        </Sidebar.Root>
      </div>
    );
  },
  args: {
    children: <></>,
  },
};
