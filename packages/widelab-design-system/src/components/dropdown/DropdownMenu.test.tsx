import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { ReactElement } from 'react';
import { describe, expect, it } from 'vitest';

import { ListItem } from '../list-item/ListItem';
import { DropdownMenu } from './DropdownMenu';

describe('DropdownMenu', () => {
  describe('Basic rendering', () => {
    it('renders dropdown trigger', () => {
      render(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      const trigger = screen.getByRole('button', { name: 'Open' });
      expect(trigger).toBeInTheDocument();
    });

    it('renders dropdown content when opened', async () => {
      const user = userEvent.setup();
      render(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>Open</DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <ListItem.Label>Item 2</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );

      const trigger = screen.getByRole('button', { name: 'Open' });
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Item 1')).toBeInTheDocument();
          expect(screen.getByText('Item 2')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });

    it('applies custom className to trigger', () => {
      render(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild className="custom-trigger">
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      const trigger = screen.getByRole('button', { name: 'Open' });
      expect(trigger).toHaveClass('custom-trigger');
    });

    it('applies custom className to content', async () => {
      const user = userEvent.setup();
      render(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content className="custom-content">
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );

      const trigger = screen.getByRole('button', { name: 'Open' });
      await user.click(trigger);

      await waitFor(
        () => {
          const content = screen.getByText('Item 1').closest('[role="menu"]');
          expect(content).toHaveClass('custom-content');
        },
        { timeout: 3000 },
      );
    });
  });

  describe('DropdownMenu Snapshots', () => {
    async function openDropdownAndGetMenu(ui: ReactElement) {
      const user = userEvent.setup();
      render(ui);
      const trigger = screen.getByRole('button', { name: 'Open' });
      await user.click(trigger);
      await waitFor(
        () => {
          expect(screen.getByRole('menu')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
      return screen.getByRole('menu');
    }

    it('matches snapshot for basic dropdown', async () => {
      const menu = await openDropdownAndGetMenu(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <ListItem.Label>Item 2</ListItem.Label>
            </DropdownMenu.Item>
            <DropdownMenu.Item>
              <ListItem.Label>Item 3</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      expect(menu).toMatchSnapshot();
    });

    it('matches snapshot for dropdown with separator', async () => {
      const menu = await openDropdownAndGetMenu(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
            <DropdownMenu.Separator />
            <DropdownMenu.Item>
              <ListItem.Label>Item 2</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      expect(menu).toMatchSnapshot();
    });

    it('matches snapshot for dropdown with label', async () => {
      const menu = await openDropdownAndGetMenu(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Label>Group 1</DropdownMenu.Label>
            <DropdownMenu.Item>
              <ListItem.Label>Item 1</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      expect(menu).toMatchSnapshot();
    });

    it('matches snapshot for dropdown with danger variant item', async () => {
      const menu = await openDropdownAndGetMenu(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item variant="danger">
              <ListItem.Label>Danger Item</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      expect(menu).toMatchSnapshot();
    });

    it('matches snapshot for dropdown with disabled item', async () => {
      const menu = await openDropdownAndGetMenu(
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button>Open</button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item disabled>
              <ListItem.Label>Disabled Item</ListItem.Label>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>,
      );
      expect(menu).toMatchSnapshot();
    });
  });
});
