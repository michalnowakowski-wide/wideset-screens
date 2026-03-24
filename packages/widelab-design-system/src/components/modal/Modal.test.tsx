import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { Button } from '../button/Button';
import { IconButton } from '../button/IconButton';
import { Modal } from './Modal';

describe('Modal', () => {
  it('renders trigger and content', () => {
    const { getByText } = render(
      <Modal.Root>
        <Modal.Trigger>Open Modal</Modal.Trigger>
        <Modal.Container>
          <Modal.Header>
            <Modal.Title>Test Modal</Modal.Title>
          </Modal.Header>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(getByText('Open Modal')).toBeInTheDocument();
    expect(() => getByText('Test Modal')).toThrow();
  });

  it('opens modal when trigger is clicked', async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = render(
      <Modal.Root>
        <Modal.Trigger>Open Modal</Modal.Trigger>
        <Modal.Container>
          <Modal.Header>
            <Modal.Title>Modal Title</Modal.Title>
          </Modal.Header>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(queryByText('Modal Title')).not.toBeInTheDocument();

    await user.click(getByText('Open Modal'));

    await waitFor(() => {
      expect(getByText('Modal Title')).toBeInTheDocument();
    });
  });

  it('does not render close button by default', async () => {
    const { queryByLabelText } = render(
      <Modal.Root defaultOpen>
        <Modal.Trigger>Open</Modal.Trigger>
        <Modal.Container>
          <Modal.Title>Modal</Modal.Title>
        </Modal.Container>
      </Modal.Root>,
    );

    await waitFor(() => {
      expect(queryByLabelText('Close modal')).not.toBeInTheDocument();
    });
  });

  it('closes modal when close button is clicked', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, queryByText } = render(
      <Modal.Root defaultOpen>
        <Modal.Trigger>Open</Modal.Trigger>
        <Modal.Container>
          <Modal.Header>
            <Modal.Title>Modal Title</Modal.Title>
            <Modal.Close asChild>
              <IconButton
                aria-label="Close modal"
                icon={IconClose}
                preset="border"
                variant="secondary"
                size="sm"
                className="size-forms-sm p-0"
              />
            </Modal.Close>
          </Modal.Header>
        </Modal.Container>
      </Modal.Root>,
    );

    await waitFor(() => {
      expect(getByText('Modal Title')).toBeInTheDocument();
    });

    await user.click(getByLabelText('Close modal'));

    await waitFor(() => {
      expect(queryByText('Modal Title')).not.toBeInTheDocument();
    });
  });
});

describe('Modal.Container', () => {
  it('applies custom className', async () => {
    render(
      <Modal.Root defaultOpen>
        <Modal.Trigger>Open</Modal.Trigger>
        <Modal.Container className="custom-container">
          <Modal.Title>Modal</Modal.Title>
        </Modal.Container>
      </Modal.Root>,
    );

    await waitFor(() => {
      const container = document.querySelector('.custom-container');
      expect(container).toBeInTheDocument();
    });
  });

  it('prevents close on outside click and Escape when enabled', async () => {
    const user = userEvent.setup();
    const { getByText } = render(
      <Modal.Root defaultOpen>
        <Modal.Trigger>Open</Modal.Trigger>
        <Modal.Container persistent>
          <Modal.Header>
            <Modal.Title>Persistent Modal</Modal.Title>
          </Modal.Header>
        </Modal.Container>
      </Modal.Root>,
    );

    await waitFor(() => {
      expect(getByText('Persistent Modal')).toBeInTheDocument();
    });

    const overlay = document.querySelector('.bg-black\\/48');
    if (overlay) {
      await user.click(overlay);
    }

    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(getByText('Persistent Modal')).toBeInTheDocument();
    });
  });

  it('closes via explicit close action', async () => {
    const user = userEvent.setup();
    const { getByLabelText, getByText, queryByText } = render(
      <Modal.Root defaultOpen>
        <Modal.Trigger>Open</Modal.Trigger>
        <Modal.Container>
          <Modal.Header>
            <Modal.Title>Modal Title</Modal.Title>
          </Modal.Header>
          <Modal.Footer>
            <Modal.Close asChild>
              <Button aria-label="Close modal via footer" />
            </Modal.Close>
          </Modal.Footer>
        </Modal.Container>
      </Modal.Root>,
    );

    await waitFor(() => {
      expect(getByText('Modal Title')).toBeInTheDocument();
    });

    await user.click(getByLabelText('Close modal via footer'));

    await waitFor(() => {
      expect(queryByText('Modal Title')).not.toBeInTheDocument();
    });
  });
});

describe('Modal Snapshots', () => {
  it('matches snapshot for default modal', () => {
    const { baseElement } = render(
      <Modal.Root defaultOpen>
        <Modal.Container>
          <Modal.Header>
            <Modal.Title>Snapshot Title</Modal.Title>
            <Modal.Description>Snapshot Description</Modal.Description>
          </Modal.Header>
          <Modal.Content>Snapshot Content</Modal.Content>
          <Modal.Footer>
            <Button preset="filled">Save</Button>
            <Modal.Close asChild>
              <Button variant="secondary" preset="border">
                Cancel
              </Button>
            </Modal.Close>
          </Modal.Footer>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for medium modal', () => {
    const { baseElement } = render(
      <Modal.Root defaultOpen>
        <Modal.Container size="md">
          <Modal.Header>
            <Modal.Title>Medium Modal</Modal.Title>
          </Modal.Header>
          <Modal.Content>Content</Modal.Content>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for large modal', () => {
    const { baseElement } = render(
      <Modal.Root defaultOpen>
        <Modal.Container size="lg">
          <Modal.Header>
            <Modal.Title>Large Modal</Modal.Title>
          </Modal.Header>
          <Modal.Content>Content</Modal.Content>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for persistent modal', () => {
    const { baseElement } = render(
      <Modal.Root defaultOpen>
        <Modal.Container persistent>
          <Modal.Header>
            <Modal.Title>Persistent Modal</Modal.Title>
          </Modal.Header>
          <Modal.Content>Persistent content</Modal.Content>
        </Modal.Container>
      </Modal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });
});
