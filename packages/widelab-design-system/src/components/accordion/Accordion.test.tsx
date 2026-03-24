import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Accordion } from './Accordion';

describe('Accordion', () => {
  it('should render accordion with items', () => {
    render(
      <Accordion type="single" collapsible defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(screen.getByText('Item 1')).toBeInTheDocument();
    expect(screen.getByText('Content 1')).toBeInTheDocument();
    expect(screen.getByText('Item 2')).toBeInTheDocument();
  });

  it('should allow only one item open at a time with type="single"', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger1 = screen.getByRole('button', { name: 'Item 1' });
    const trigger2 = screen.getByRole('button', { name: 'Item 2' });

    await user.click(trigger1);
    expect(trigger1).toHaveAttribute('data-state', 'open');
    expect(trigger2).toHaveAttribute('data-state', 'closed');

    await user.click(trigger2);
    expect(trigger1).toHaveAttribute('data-state', 'closed');
    expect(trigger2).toHaveAttribute('data-state', 'open');
  });

  it('should allow multiple items open at once with type="multiple"', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="multiple">
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger1 = screen.getByRole('button', { name: 'Item 1' });
    const trigger2 = screen.getByRole('button', { name: 'Item 2' });

    await user.click(trigger1);
    expect(trigger1).toHaveAttribute('data-state', 'open');
    expect(trigger2).toHaveAttribute('data-state', 'closed');

    await user.click(trigger2);
    expect(trigger1).toHaveAttribute('data-state', 'open');
    expect(trigger2).toHaveAttribute('data-state', 'open');
  });

  it('should support Enter key to toggle accordion items', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger = screen.getByRole('button', { name: 'Item 1' });
    expect(trigger).toHaveAttribute('data-state', 'closed');

    trigger.focus();
    await user.keyboard('{Enter}');

    expect(trigger).toHaveAttribute('data-state', 'open');

    await user.keyboard('{Enter}');
    expect(trigger).toHaveAttribute('data-state', 'closed');
  });

  it('should support Space key to toggle accordion items', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger = screen.getByRole('button', { name: 'Item 1' });
    expect(trigger).toHaveAttribute('data-state', 'closed');

    trigger.focus();
    await user.keyboard(' ');

    expect(trigger).toHaveAttribute('data-state', 'open');

    await user.keyboard(' ');
    expect(trigger).toHaveAttribute('data-state', 'closed');
  });

  it('should support arrow key navigation between triggers', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger1 = screen.getByRole('button', { name: 'Item 1' });
    const trigger2 = screen.getByRole('button', { name: 'Item 2' });

    trigger1.focus();
    expect(trigger1).toHaveFocus();

    await user.keyboard('{ArrowDown}');
    expect(trigger2).toHaveFocus();

    await user.keyboard('{ArrowUp}');
    expect(trigger1).toHaveFocus();
  });

  it('should not allow disabled items to be opened', async () => {
    const user = userEvent.setup();

    render(
      <Accordion type="single" collapsible>
        <Accordion.Item value="item-1" disabled>
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    const trigger1 = screen.getByRole('button', { name: 'Item 1' });
    const trigger2 = screen.getByRole('button', { name: 'Item 2' });

    await user.click(trigger1);
    expect(trigger1).toHaveAttribute('data-state', 'closed');
    expect(trigger2).toHaveAttribute('data-state', 'closed');

    await user.click(trigger2);
    expect(trigger1).toHaveAttribute('data-state', 'closed');
    expect(trigger2).toHaveAttribute('data-state', 'open');
  });

  it('should match snapshot for default accordion', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item-1" collapsible>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for disabled accordion', () => {
    const { container } = render(
      <Accordion type="single" defaultValue="item-1" collapsible disabled>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for contained variant', () => {
    const { container } = render(
      <Accordion type="single" collapsible defaultValue="item-1" contained>
        <Accordion.Item value="item-1">
          <Accordion.Trigger>Item 1</Accordion.Trigger>
          <Accordion.Content>Content 1</Accordion.Content>
        </Accordion.Item>
        <Accordion.Item value="item-2">
          <Accordion.Trigger>Item 2</Accordion.Trigger>
          <Accordion.Content>Content 2</Accordion.Content>
        </Accordion.Item>
      </Accordion>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });
});
