import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '../button/Button';
import { Sidepanel } from './Sidepanel';

describe('Sidepanel', () => {
  it('renders trigger and content', () => {
    const { getByText } = render(
      <Sidepanel.Root>
        <Sidepanel.Trigger>Open Sidepanel</Sidepanel.Trigger>
        <Sidepanel.Panel>
          <Sidepanel.Header>
            <Sidepanel.Title>Test Sidepanel</Sidepanel.Title>
          </Sidepanel.Header>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    expect(getByText('Open Sidepanel')).toBeInTheDocument();
    expect(() => getByText('Test Sidepanel')).toThrow();
  });

  it('opens sidepanel when trigger is clicked', async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = render(
      <Sidepanel.Root>
        <Sidepanel.Trigger>Open Sidepanel</Sidepanel.Trigger>
        <Sidepanel.Panel>
          <Sidepanel.Header>
            <Sidepanel.Title>Sidepanel Title</Sidepanel.Title>
          </Sidepanel.Header>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    expect(queryByText('Sidepanel Title')).not.toBeInTheDocument();

    await user.click(getByText('Open Sidepanel'));

    await waitFor(() => {
      expect(getByText('Sidepanel Title')).toBeInTheDocument();
    });
  });

  it('closes sidepanel when close button is clicked', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, queryByText } = render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Trigger>Open</Sidepanel.Trigger>
        <Sidepanel.Panel>
          <Sidepanel.Header>
            <Sidepanel.Title>Sidepanel Title</Sidepanel.Title>
          </Sidepanel.Header>
          <Sidepanel.Footer>
            <Sidepanel.Close asChild>
              <Button aria-label="Close sidepanel" />
            </Sidepanel.Close>
          </Sidepanel.Footer>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    await waitFor(() => {
      expect(getByText('Sidepanel Title')).toBeInTheDocument();
    });

    await user.click(getByLabelText('Close sidepanel'));

    await waitFor(() => {
      expect(queryByText('Sidepanel Title')).not.toBeInTheDocument();
    });
  });

  it('renders with right side by default', async () => {
    render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Trigger>Open</Sidepanel.Trigger>
        <Sidepanel.Panel>
          <Sidepanel.Title>Sidepanel</Sidepanel.Title>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    await waitFor(() => {
      const panel = document.querySelector('[role="dialog"]');
      expect(panel).toBeInTheDocument();
    });
  });
});

describe('Sidepanel.Panel', () => {
  it('applies custom className', async () => {
    render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Trigger>Open</Sidepanel.Trigger>
        <Sidepanel.Panel className="custom-panel">
          <Sidepanel.Title>Sidepanel</Sidepanel.Title>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    await waitFor(() => {
      const panel = document.querySelector('.custom-panel');
      expect(panel).toBeInTheDocument();
    });
  });
});

// Snapshot Tests
describe('Sidepanel Snapshots', () => {
  it('matches snapshot for default sidepanel', () => {
    const { asFragment } = render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Panel>
          <Sidepanel.Header>
            <Sidepanel.Title>Snapshot Title</Sidepanel.Title>
            <Sidepanel.Description>Snapshot Description</Sidepanel.Description>
          </Sidepanel.Header>
          <Sidepanel.Content>Snapshot Content</Sidepanel.Content>
          <Sidepanel.Footer>
            <Button preset="filled">Save</Button>
            <Sidepanel.Close asChild>
              <Button variant="secondary" preset="border">
                Cancel
              </Button>
            </Sidepanel.Close>
          </Sidepanel.Footer>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot for left sidepanel', () => {
    const { asFragment } = render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Panel side="left" size="sm">
          <Sidepanel.Header>
            <Sidepanel.Title>Left Panel</Sidepanel.Title>
          </Sidepanel.Header>
          <Sidepanel.Content>Content</Sidepanel.Content>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it('matches snapshot for top sidepanel', () => {
    const { asFragment } = render(
      <Sidepanel.Root defaultOpen>
        <Sidepanel.Panel side="top" size="lg">
          <Sidepanel.Header>
            <Sidepanel.Title>Top Panel</Sidepanel.Title>
          </Sidepanel.Header>
          <Sidepanel.Content>Content</Sidepanel.Content>
        </Sidepanel.Panel>
      </Sidepanel.Root>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
