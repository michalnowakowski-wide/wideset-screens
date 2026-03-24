import { StoryObj } from '@storybook/react-vite';
import { Link, MemoryRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { IconBugReport, IconCalendar } from 'src/icons';

import { Tabs } from './Tabs';
import { TabsProps } from './Tabs.types';

const sizes: TabsProps['size'][] = ['sm', 'lg'];
const types: TabsProps['type'][] = ['regular', 'fullWidth', 'pill'];

const meta = {
  title: 'Components/Tabs',
  tags: ['autodocs'],
  component: Tabs,
  argTypes: {
    size: {
      control: 'radio',
      options: sizes,
      description: 'The size of the tabs',
      table: {
        type: { summary: "'sm' | 'lg'" },
        defaultValue: { summary: "'lg'" },
      },
    },
    type: {
      control: 'radio',
      options: types,
      description: 'The visual style variant of the tabs',
      table: {
        type: { summary: "'regular' | 'fullWidth' | 'pill'" },
        defaultValue: { summary: "'regular'" },
      },
    },
    divider: {
      control: 'boolean',
      description: 'Whether to show a divider beneath the tabs',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Whether to disable all the tabs',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    children: {
      description: 'The content of the tabs',
      table: {
        type: { summary: 'React.ReactNode' },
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
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex w-full flex-col gap-8">
      <Tabs {...args} defaultValue="tab1">
        <Tabs.List>
          <Tabs.Item value="tab1">
            <Tabs.Icon Icon={IconCalendar} className="mr-2" />
            <Tabs.Label>Tab 1</Tabs.Label>
            <Tabs.Count>2</Tabs.Count>
          </Tabs.Item>
          <Tabs.Item value="tab2">
            <Tabs.Icon Icon={IconBugReport} className="mr-2" />
            <Tabs.Label>Tab 2</Tabs.Label>
          </Tabs.Item>
          <Tabs.Item value="tab3">
            <Tabs.Label>Tab 3</Tabs.Label>
            <Tabs.Count>9</Tabs.Count>
          </Tabs.Item>
        </Tabs.List>
        <Tabs.Content value="tab1" className="py-8">
          Content of tab1
        </Tabs.Content>
        <Tabs.Content value="tab2" className="py-8">
          Content of tab2
        </Tabs.Content>
        <Tabs.Content value="tab3" className="py-8">
          Content of tab3
        </Tabs.Content>
      </Tabs>
    </div>
  ),
  args: {
    type: 'regular',
    size: 'lg',
    divider: true,
    children: '',
  },
};

type TabsTypeRendererProps = {
  type: TabsProps['type'];
};

const TabsTypeRenderer = ({ type }: TabsTypeRendererProps) => {
  const sizes: TabsProps['size'][] = ['sm', 'lg'];

  return (
    <div className="flex flex-row justify-stretch gap-32">
      {sizes.map((size) => (
        <Tabs key={size} type={type} size={size} defaultValue="tab1" divider={type !== 'pill'}>
          <Tabs.List>
            <Tabs.Item value="tab1">
              <Tabs.Label>Tab 1</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab2">
              <Tabs.Label>Tab 2</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab3">
              <Tabs.Label>Tab 3</Tabs.Label>
            </Tabs.Item>
          </Tabs.List>
        </Tabs>
      ))}
    </div>
  );
};

const GET_TABS_TYPE_RENDERER_CODE = (type: TabsProps['type'], storyName: string) => `
        <Tabs key={${storyName}} type="${type}" size={size} defaultValue="tab1">
          <Tabs.List>
            <Tabs.Item value="tab1">
              <Tabs.Label>Tab 1</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab2">
              <Tabs.Label>Tab 2</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab3">
              <Tabs.Label>Tab 3</Tabs.Label>
            </Tabs.Item>
          </Tabs.List>
        </Tabs>
`;

const createTabsTypeStory = (type: TabsProps['type'], storyName: string): Story => ({
  render: () => <TabsTypeRenderer type={type} />,
  parameters: {
    docs: {
      source: {
        code: `${GET_TABS_TYPE_RENDERER_CODE(type, storyName)}`,
        language: 'tsx',
        type: 'code',
      },
    },
  },
});

export const Regular = createTabsTypeStory('regular', 'Regular');

export const FullWidth = createTabsTypeStory('fullWidth', 'FullWidth');

export const Pill = createTabsTypeStory('pill', 'Pill');

const RoutingTabs = () => {
  const location = useLocation();
  const currentTab = location.pathname.slice(1) || 'tab2';

  return (
    <>
      <Tabs type="pill" value={currentTab}>
        <Tabs.List>
          <Tabs.Item value="tab1" active={location.pathname === '/tab1'} asChild>
            <Link to="/tab1" tabIndex={-1}>
              <Tabs.Label>Link 1</Tabs.Label>
            </Link>
          </Tabs.Item>
          <Tabs.Item value="tab2" active={location.pathname === '/tab2'} asChild>
            <Link to="/tab2" tabIndex={-1}>
              <Tabs.Label>Link 2</Tabs.Label>
            </Link>
          </Tabs.Item>
          <Tabs.Item value="tab3" active={location.pathname === '/tab3'} asChild>
            <Link to="/tab3" tabIndex={-1}>
              <Tabs.Label>Link 3</Tabs.Label>
            </Link>
          </Tabs.Item>
        </Tabs.List>
      </Tabs>

      <Routes>
        <Route path="/tab1" element={<div className="py-8">Content of Tab 1</div>} />
        <Route path="/tab2" element={<div className="py-8">Content of Tab 2</div>} />
        <Route path="/tab3" element={<div className="py-8">Content of Tab 3</div>} />
      </Routes>
    </>
  );
};

export const Routing: Story = {
  render: () => (
    <Router initialEntries={['/tab2']}>
      <RoutingTabs />
    </Router>
  ),
  parameters: {
    docs: {
      source: {
        code: `import { Link, MemoryRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { Tabs } from './Tabs';

const RoutingTabs = () => {
  const location = useLocation();
  const currentTab = location.pathname.slice(1) || 'tab2';

  return (
    <>
      <Tabs type="pill" value={currentTab}>
        <Tabs.List>
          <Tabs.Item value="tab1" active={location.pathname === '/tab1'} asChild>
            <Link to="/tab1" tabIndex={-1}>
              <Tabs.Label>Link 1</Tabs.Label>
            </Link>
          </Tabs.Item>
          <Tabs.Item value="tab2" active={location.pathname === '/tab2'} asChild>
            <Link to="/tab2" tabIndex={-1}>
              <Tabs.Label>Link 2</Tabs.Label>
            </Link>
          </Tabs.Item>
          <Tabs.Item value="tab3" active={location.pathname === '/tab3'} asChild>
            <Link to="/tab3" tabIndex={-1}>
              <Tabs.Label>Link 3</Tabs.Label>
            </Link>
          </Tabs.Item>
        </Tabs.List>
      </Tabs>

      <Routes>
        <Route path="/tab1" element={<div className="py-8">Content of Tab 1</div>} />
        <Route path="/tab2" element={<div className="py-8">Content of Tab 2</div>} />
        <Route path="/tab3" element={<div className="py-8">Content of Tab 3</div>} />
      </Routes>
    </>
  );
};

export const Routing = () => (
  <Router initialEntries={['/tab2']}>
    <RoutingTabs />
  </Router>
);`,
        language: 'tsx',
        type: 'code',
      },
    },
  },
};

export const DisabledTabsItem = () => {
  return (
    <div className="flex flex-col gap-16">
      <div className="flex flex-col gap-4">
        <h3>Regular</h3>
        <Tabs type="regular" size="sm" defaultValue="tab1">
          <Tabs.List>
            <Tabs.Item value="tab1">
              <Tabs.Label>Tab 1</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab2" disabled>
              <Tabs.Label>Tab 2</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab3">
              <Tabs.Label>Tab 3</Tabs.Label>
            </Tabs.Item>
          </Tabs.List>
        </Tabs>
      </div>

      <div className="flex flex-col gap-4">
        <h3>Full Width</h3>
        <Tabs type="fullWidth" size="sm" defaultValue="tab1">
          <Tabs.List>
            <Tabs.Item value="tab1">
              <Tabs.Label>Tab 1</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab2" disabled>
              <Tabs.Label>Tab 2</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab3">
              <Tabs.Label>Tab 3</Tabs.Label>
            </Tabs.Item>
          </Tabs.List>
        </Tabs>
      </div>

      <div className="flex flex-col gap-4">
        <h3>Pill</h3>
        <Tabs type="pill" size="sm" defaultValue="tab1">
          <Tabs.List>
            <Tabs.Item value="tab1">
              <Tabs.Label>Tab 1</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab2" disabled>
              <Tabs.Label>Tab 2</Tabs.Label>
            </Tabs.Item>
            <Tabs.Item value="tab3">
              <Tabs.Label>Tab 3</Tabs.Label>
            </Tabs.Item>
          </Tabs.List>
        </Tabs>
      </div>
    </div>
  );
};
