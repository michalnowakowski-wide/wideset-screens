import type { Meta } from '@storybook/react-vite';
import { useEffect, useState } from 'react';

import { Banner } from './Banner';
import { Command } from './Command';
import { ListItem } from './ListItem';
import { Shortcut } from './Shortcut';

const meta: Meta<typeof Command> = {
  title: 'Components (Deprecated)/Command',
  component: Command,
  argTypes: {},
  parameters: {
    layout: 'centered',
  },
};

export default meta;

export const Default = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const onSelectOption = (option: string) => {
    console.log(`${option} Selected`);
    setOpen(false);
  };

  return (
    <div>
      <div>
        <Banner variant="notice" className="mb-4">
          Dialog is not in Figma. Created because needed by other components.
        </Banner>
        <div>
          Press
          <Shortcut symbols={['Command', '+', 'k']} className="mx-2" />
          to open Command Dialog
        </div>
      </div>
      <Command.Dialog open={open} onOpenChange={setOpen}>
        <Command.Input placeholder="Type a command or search..." />
        <Command.List>
          <Command.Empty>No results found.</Command.Empty>
          <Command.Group heading="Suggestions">
            <Command.Item onSelect={() => onSelectOption('Calendar')}>Calendar</Command.Item>
            <Command.Item onSelect={() => onSelectOption('Search Emoji')}>
              Search Emoji
            </Command.Item>
            <Command.Item onSelect={() => onSelectOption('Calculator')}>Calculator</Command.Item>
          </Command.Group>
          <Command.Separator />
          <Command.Group heading="Settings">
            <Command.Item onSelect={() => onSelectOption('Profile')}>
              <ListItem.Content>
                <ListItem.Label>Profile</ListItem.Label>
                <ListItem.Description>Description</ListItem.Description>
              </ListItem.Content>
              <ListItem.Suffix>
                <Shortcut symbols={['Command', 'P']} />
              </ListItem.Suffix>
            </Command.Item>
            <Command.Item onSelect={() => onSelectOption('Billing')}>
              <ListItem.Content>
                <ListItem.Label>Billing</ListItem.Label>
                <ListItem.Description>Description</ListItem.Description>
              </ListItem.Content>
              <ListItem.Suffix>
                <Shortcut symbols={['Command', 'B']} />
              </ListItem.Suffix>
            </Command.Item>
            <Command.Item onSelect={() => onSelectOption('Settings')}>
              <ListItem.Content>
                <ListItem.Label>Settings</ListItem.Label>
                <ListItem.Description>Description</ListItem.Description>
              </ListItem.Content>
              <ListItem.Suffix>
                <Shortcut symbols={['Command', 'S']} />
              </ListItem.Suffix>
            </Command.Item>
          </Command.Group>
        </Command.List>
      </Command.Dialog>
    </div>
  );
};
