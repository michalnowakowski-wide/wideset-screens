import { render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { StatusModal } from './StatusModal';

describe('StatusModal', () => {
  it('renders trigger and content', () => {
    const { getByText } = render(
      <StatusModal.Root>
        <StatusModal.Trigger>Open StatusModal</StatusModal.Trigger>
        <StatusModal.Container>
          <StatusModal.Title>Test StatusModal</StatusModal.Title>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    expect(getByText('Open StatusModal')).toBeInTheDocument();
    expect(() => getByText('Test StatusModal')).toThrow();
  });

  it('opens status modal when trigger is clicked', async () => {
    const user = userEvent.setup();
    const { getByText, queryByText } = render(
      <StatusModal.Root status="positive" orientation="horizontal">
        <StatusModal.Trigger>Open StatusModal</StatusModal.Trigger>
        <StatusModal.Container>
          <StatusModal.Title>Status Title</StatusModal.Title>
          <StatusModal.Content>Status Content</StatusModal.Content>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    expect(queryByText('Status Title')).not.toBeInTheDocument();

    await user.click(getByText('Open StatusModal'));

    await waitFor(() => {
      expect(getByText('Status Title')).toBeInTheDocument();
      expect(getByText('Status Content')).toBeInTheDocument();
    });
  });

  it('uses fixed max width 600px', async () => {
    render(
      <StatusModal.Root defaultOpen>
        <StatusModal.Container>
          <StatusModal.Title>Fixed Width</StatusModal.Title>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    await waitFor(() => {
      const container = document.querySelector('[role="dialog"]');
      expect(container).toHaveClass('max-w-[600px]');
    });
  });

  it('renders status icon for error status', async () => {
    render(
      <StatusModal.Root defaultOpen status="error">
        <StatusModal.Container>
          <StatusModal.Title>Error Title</StatusModal.Title>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    await waitFor(() => {
      const iconWrapper = document.querySelector('[role="dialog"] [aria-hidden="true"]');
      expect(iconWrapper).toBeInTheDocument();
    });
  });

  it('does not render icon for neutral status', async () => {
    render(
      <StatusModal.Root defaultOpen status="neutral">
        <StatusModal.Container>
          <StatusModal.Title>Neutral Title</StatusModal.Title>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    await waitFor(() => {
      const iconWrapper = document.querySelector('[role="dialog"] [aria-hidden="true"]');
      expect(iconWrapper).not.toBeInTheDocument();
    });
  });
});

describe('StatusModal snapshots', () => {
  it('matches snapshot for default status modal', () => {
    const { baseElement } = render(
      <StatusModal.Root defaultOpen status="neutral" orientation="horizontal">
        <StatusModal.Container>
          <StatusModal.Title>Snapshot Title</StatusModal.Title>
          <StatusModal.Content>Snapshot Content</StatusModal.Content>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for positive vertical status modal', () => {
    const { baseElement } = render(
      <StatusModal.Root defaultOpen status="positive" orientation="vertical">
        <StatusModal.Container>
          <StatusModal.Title>Positive</StatusModal.Title>
          <StatusModal.Content>Positive content</StatusModal.Content>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });

  it('matches snapshot for error status modal', () => {
    const { baseElement } = render(
      <StatusModal.Root defaultOpen status="error" orientation="horizontal">
        <StatusModal.Container>
          <StatusModal.Title>Error</StatusModal.Title>
          <StatusModal.Content>Error content</StatusModal.Content>
        </StatusModal.Container>
      </StatusModal.Root>,
    );

    expect(baseElement).toMatchSnapshot();
  });
});
