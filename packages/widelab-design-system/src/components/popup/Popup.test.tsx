import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { Popup } from './Popup';

describe('Popup', () => {
  it('renders trigger and content', () => {
    const { getByText } = render(
      <Popup.Root>
        <Popup.Trigger>Open Popup</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Test Popup</Popup.Title>
          </Popup.Header>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(getByText('Open Popup')).toBeInTheDocument();
    expect(() => getByText('Test Popup')).toThrow();
  });

  it('opens popup when trigger is clicked', async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = render(
      <Popup.Root>
        <Popup.Trigger>Open Popup</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Popup Title</Popup.Title>
          </Popup.Header>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(queryByText('Popup Title')).not.toBeInTheDocument();

    await user.click(getByText('Open Popup'));

    await waitFor(() => {
      expect(getByText('Popup Title')).toBeInTheDocument();
    });
  });

  it('closes popup when close button is clicked', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, queryByText } = render(
      <Popup.Root defaultOpen>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Popup Title</Popup.Title>
            <Popup.Close asChild>
              <IconButton
                aria-label="Close popup"
                icon={IconClose}
                preset="border"
                variant="secondary"
                size="sm"
                className="size-forms-sm p-0"
              />
            </Popup.Close>
          </Popup.Header>
        </Popup.Container>
      </Popup.Root>,
    );

    await waitFor(() => {
      expect(getByText('Popup Title')).toBeInTheDocument();
    });

    await user.click(getByLabelText('Close popup'));

    await waitFor(() => {
      expect(queryByText('Popup Title')).not.toBeInTheDocument();
    });
  });
});

describe('Popup.Content', () => {
  it('renders children', async () => {
    const user = userEvent.setup();
    const { getByText } = render(
      <Popup.Root>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Content>Test content</Popup.Content>
        </Popup.Container>
      </Popup.Root>,
    );

    await user.click(getByText('Open'));

    await waitFor(() => {
      expect(getByText('Test content')).toBeInTheDocument();
    });
  });
});

describe('Popup.Footer', () => {
  it('renders footer with default variant', async () => {
    const user = userEvent.setup();
    const { getByText } = render(
      <Popup.Root>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Footer>
            <Button preset="filled">Confirm</Button>
          </Popup.Footer>
        </Popup.Container>
      </Popup.Root>,
    );

    await user.click(getByText('Open'));

    await waitFor(() => {
      expect(getByText('Confirm')).toBeInTheDocument();
    });
  });
});

describe('Popup Snapshots', () => {
  it('matches snapshot for default popup', () => {
    const { baseElement } = render(
      <Popup.Root defaultOpen>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Snapshot Title</Popup.Title>
          </Popup.Header>
          <Popup.Content>Snapshot Content</Popup.Content>
          <Popup.Footer>
            <Button preset="filled">Save</Button>
            <Popup.Close asChild>
              <Button variant="secondary" preset="border">
                Cancel
              </Button>
            </Popup.Close>
          </Popup.Footer>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for popup with description', () => {
    const { baseElement } = render(
      <Popup.Root defaultOpen>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Popup Title</Popup.Title>
          </Popup.Header>
          <Popup.Content>
            <Popup.Description>Snapshot Description</Popup.Description>
          </Popup.Content>
          <Popup.Footer>
            <Button preset="filled">Save</Button>
          </Popup.Footer>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for persistent popup', () => {
    const { baseElement } = render(
      <Popup.Root defaultOpen>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container persistent>
          <Popup.Header>
            <Popup.Title>Persistent Popup</Popup.Title>
          </Popup.Header>
          <Popup.Content>Persistent content</Popup.Content>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for popup with extension footer', () => {
    const { baseElement } = render(
      <Popup.Root defaultOpen>
        <Popup.Trigger>Open</Popup.Trigger>
        <Popup.Container>
          <Popup.Header>
            <Popup.Title>Extension Footer</Popup.Title>
          </Popup.Header>
          <Popup.Content>Content</Popup.Content>
          <Popup.Footer variant="extension">
            <Button variant="secondary" preset="ghost">
              Get help
            </Button>
            <Button preset="filled">Save</Button>
          </Popup.Footer>
        </Popup.Container>
      </Popup.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });
});
