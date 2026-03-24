import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';

import { Button } from '../button/Button';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  describe('Basic rendering', () => {
    it('should render tooltip trigger', () => {
      render(
        <Tooltip>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Tooltip content</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const button = screen.getByRole('button', { name: 'Hover me' });
      expect(button).toBeInTheDocument();
    });

    it('should render tooltip content when open', async () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Tooltip content</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      await waitFor(() => {
        const labels = screen.getAllByText('Tooltip content');
        expect(labels.length).toBeGreaterThan(0);
      });
    });

    it('should apply default variant', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toHaveClass('bg-static-overlay');
    });
  });

  describe('Arrow prop', () => {
    it('should render arrow by default', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      const arrow = content.querySelector('[data-testid="tooltip-arrow"]');
      expect(arrow).toBeInTheDocument();
    });

    it('should not render arrow when arrow is false', () => {
      render(
        <Tooltip arrow={false} defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      const arrow = content.querySelector('[data-testid="tooltip-arrow"]');
      expect(arrow).not.toBeInTheDocument();
    });
  });

  describe('Interaction', () => {
    it('should show tooltip on hover', async () => {
      const user = userEvent.setup();
      render(
        <Tooltip>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content>
            <Tooltip.Label>Tooltip content</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const button = screen.getByRole('button', { name: 'Hover me' });
      await user.hover(button);
      await waitFor(
        () => {
          const labels = screen.getAllByText('Tooltip content');
          expect(labels.length).toBeGreaterThan(0);
        },
        { timeout: 2000 },
      );
    });
  });

  // Snapshot Tests
  describe('Tooltip Snapshots', () => {
    it('matches snapshot for default tooltip', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip Label</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });

    it('matches snapshot for inverse variant', () => {
      render(
        <Tooltip variant="inverse" defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip Label</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });

    it('matches snapshot without arrow', () => {
      render(
        <Tooltip arrow={false} defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip Label</Tooltip.Label>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });

    it('matches snapshot with label and description', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content data-testid="tooltip-content">
            <Tooltip.Label>Tooltip Label</Tooltip.Label>
            <Tooltip.Description>Tooltip Description</Tooltip.Description>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });

    it('matches snapshot with different sides', () => {
      const sides = ['top', 'right', 'bottom', 'left'] as const;
      sides.forEach((side) => {
        const { unmount } = render(
          <Tooltip defaultOpen>
            <Tooltip.Trigger asChild>
              <Button>Hover me</Button>
            </Tooltip.Trigger>
            <Tooltip.Content side={side} data-testid="tooltip-content">
              <Tooltip.Label>Tooltip Label</Tooltip.Label>
            </Tooltip.Content>
          </Tooltip>,
        );
        const content = screen.getByTestId('tooltip-content');
        expect(content).toMatchSnapshot();
        unmount();
      });
    });

    it('matches snapshot with custom className', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Content className="max-w-48" data-testid="tooltip-content">
            <Tooltip.Label>Tooltip Label</Tooltip.Label>
            <Tooltip.Description>Long description text</Tooltip.Description>
          </Tooltip.Content>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });

    it('matches snapshot with Portal', () => {
      render(
        <Tooltip defaultOpen>
          <Tooltip.Trigger asChild>
            <Button>Hover me</Button>
          </Tooltip.Trigger>
          <Tooltip.Portal>
            <Tooltip.Content data-testid="tooltip-content">
              <Tooltip.Label>Tooltip Label</Tooltip.Label>
            </Tooltip.Content>
          </Tooltip.Portal>
        </Tooltip>,
      );
      const content = screen.getByTestId('tooltip-content');
      expect(content).toMatchSnapshot();
    });
  });
});
