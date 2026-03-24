import type { Meta } from '@storybook/react-vite';
import { IconArrowRight, IconDownload } from 'src/icons';

import { Avatar } from '../avatar/Avatar';
import { Checkbox } from '../checkbox/Checkbox';
import { Switch } from '../switch/Switch';
import { Banner } from './Banner';
import { Button } from './button/Button';
import { ListItem } from './ListItem';
import { Shortcut } from './Shortcut';

const meta: Meta<typeof ListItem> = {
  title: 'Components (Deprecated)/ListItem',
  tags: ['autodocs'],
  component: ListItem,
  argTypes: {},
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const ListItems = () => (
  <div>
    <Banner variant="notice" className="mb-4">
      For visual purpose only, behavior is not part of these examples
    </Banner>
    <div className="w-80">
      <ListItem
        onClick={() => {
          console.log('clicked');
        }}
      >
        <ListItem.Label>Label</ListItem.Label>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label that is longer than one line will be truncated</ListItem.Label>
          <ListItem.Description>
            The same trancation will be applied on description
          </ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Avatar size="xs" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Avatar size="xs" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <ListItem.HelperText>Helper text</ListItem.HelperText>
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Button preset="link">Link buttton</Button>
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Avatar size="xs" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Prefix>
          <Checkbox />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Shortcut symbols={['Command', 'Shift']} />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label that is longer than one line will be truncated</ListItem.Label>
          <ListItem.Description>
            The same trancation will be applied on description
          </ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Shortcut symbols={['Command', 'Shift']} />
        </ListItem.Suffix>
      </ListItem>

      <ListItem>
        <ListItem.Content>
          <ListItem.Label>Label</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <ListItem.HelperText>Helper text</ListItem.HelperText>
          <Shortcut symbols={['Command', 'Shift']} />
          <IconArrowRight />
        </ListItem.Suffix>
      </ListItem>

      <ListItem preset="destructive">
        <ListItem.Prefix>
          <IconDownload className="h-6 w-6" />
        </ListItem.Prefix>
        <ListItem.Content>
          <ListItem.Label>Label Destructive</ListItem.Label>
          <ListItem.Description>Description</ListItem.Description>
        </ListItem.Content>
        <ListItem.Suffix>
          <Switch />
        </ListItem.Suffix>
      </ListItem>
    </div>
  </div>
);
