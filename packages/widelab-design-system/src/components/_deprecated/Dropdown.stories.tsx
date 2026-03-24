import { useState } from 'react';
import {
  IconArrowDown,
  IconBugReport,
  IconClock,
  IconDownload,
  IconFolder,
  IconInfo,
  IconLogout,
  IconStar,
} from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Switch } from '../switch/Switch';
import { Dropdown, DropdownContentProps, DropdownProps } from './Dropdown';
import { IconButton } from './IconButton';
import { ListItem } from './ListItem';

const sides: DropdownContentProps['side'][] = ['bottom', 'left', 'right', 'top'];
const align: DropdownContentProps['align'][] = ['start', 'center', 'end'];

const meta = {
  title: 'Components (Deprecated)/Dropdown',
  component: Dropdown,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    side: {
      control: 'radio',
      options: sides,
    },
    align: {
      control: 'radio',
      options: align,
    },
  },
};

export default meta;

export const Default = {
  render: ({ side, align }: DropdownProps & DropdownContentProps) => (
    <div>
      <Dropdown>
        <Dropdown.Trigger asChild>
          <IconButton Icon={IconArrowDown} preset="border" variant="secondary" />
        </Dropdown.Trigger>
        <Dropdown.Content side={side} align={align}>
          <Dropdown.Item>
            <ListItem.Prefix>
              <IconDownload className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Download</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item>
            <ListItem.Prefix>
              <IconBugReport className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Bugs</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item>
            <ListItem.Prefix>
              <IconInfo className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>More Info</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  ),
  args: {},
};

export const Example1 = () => {
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex gap-10">
      <Dropdown>
        <Dropdown.Trigger>
          <Avatar
            src="https://images.unsplash.com/photo-1601578485193-074b446d451d?q=80&w=160&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            shape="square"
          />
        </Dropdown.Trigger>
        <Dropdown.Content className="w-60" side="right" align="end">
          <div className="flex items-center gap-2">
            <Avatar
              src="https://images.unsplash.com/photo-1601578485193-074b446d451d?q=80&w=160&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              shape="square"
            />
            <div>
              <div className="text-dynamic-text-secondary-default typography-label-strong-sm">
                Sandra Marx
              </div>
              <div className="text-static-text-subtle typography-label-sm">sandra@gmail.com</div>
            </div>
          </div>
          <Dropdown.Separator />
          <Dropdown.Item onSelect={() => console.log('Integrations Clicked')}>
            <ListItem.Prefix>
              <IconFolder className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Integrations</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item>
            <ListItem.Prefix>
              <IconClock className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>History</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item>
            <ListItem.Prefix>
              <IconStar className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Upgrade to Pro</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Item
            onSelect={(event) => {
              event.preventDefault();
              setEnabled((prev) => !prev);
            }}
          >
            <ListItem.Prefix>
              <IconInfo className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Switch Option</ListItem.Label>
            </ListItem.Content>
            <ListItem.Suffix>
              <Switch checked={enabled} />
            </ListItem.Suffix>
          </Dropdown.Item>
          <Dropdown.Item disabled>
            <ListItem.Prefix>
              <IconBugReport className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Disabled option</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
          <Dropdown.Separator />
          <Dropdown.Item preset="destructive">
            <ListItem.Prefix>
              <IconLogout className="h-6 w-6" />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Logout</ListItem.Label>
            </ListItem.Content>
          </Dropdown.Item>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
};

export const CheckboxItem = () => {
  const [checkedItem, setCheckedItem] = useState<'widelab' | 'mercedes'>('widelab');

  return (
    <div className="flex gap-10">
      <Dropdown>
        <Dropdown.Trigger>
          <Avatar
            src="https://scontent-waw1-1.xx.fbcdn.net/v/t39.30808-6/222650608_2980660618819847_6413265874180611547_n.png?_nc_cat=106&ccb=1-7&_nc_sid=efb6e6&_nc_ohc=jV2Jdgo88dQAX8n__6v&_nc_ht=scontent-waw1-1.xx&cb_e2o_trans=q&oh=00_AfAktlcI2myAZrCyL8xGUg7oTmfqkaZyLDVkKvfFlmgzPA&oe=65CAB13F"
            shape="square"
          />
        </Dropdown.Trigger>
        <Dropdown.Content className="w-60" side="right" align="start">
          <Dropdown.CheckboxItem
            checked={checkedItem === 'mercedes'}
            onCheckedChange={() => setCheckedItem('mercedes')}
          >
            <ListItem.Prefix>
              <Avatar
                src="https://i.pinimg.com/originals/7f/2a/81/7f2a817ea0d30ae47275d76476492994.jpg"
                shape="square"
              />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Mercedes</ListItem.Label>
              <ListItem.Description>Enterprise Plan</ListItem.Description>
            </ListItem.Content>
          </Dropdown.CheckboxItem>
          <Dropdown.CheckboxItem
            checked={checkedItem === 'widelab'}
            onCheckedChange={() => setCheckedItem('widelab')}
          >
            <ListItem.Prefix>
              <Avatar
                src="https://scontent-waw1-1.xx.fbcdn.net/v/t39.30808-6/222650608_2980660618819847_6413265874180611547_n.png?_nc_cat=106&ccb=1-7&_nc_sid=efb6e6&_nc_ohc=jV2Jdgo88dQAX8n__6v&_nc_ht=scontent-waw1-1.xx&cb_e2o_trans=q&oh=00_AfAktlcI2myAZrCyL8xGUg7oTmfqkaZyLDVkKvfFlmgzPA&oe=65CAB13F"
                shape="square"
              />
            </ListItem.Prefix>
            <ListItem.Content>
              <ListItem.Label>Widelab</ListItem.Label>
              <ListItem.Description>Team Plan</ListItem.Description>
            </ListItem.Content>
          </Dropdown.CheckboxItem>
        </Dropdown.Content>
      </Dropdown>
    </div>
  );
};
