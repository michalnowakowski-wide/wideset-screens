import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ActionBar } from './ActionBar';

describe('ActionBar', () => {
  it('renders with children', () => {
    render(
      <ActionBar>
        <span>Inside</span>
      </ActionBar>,
    );
    expect(screen.getByText('Inside')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <ActionBar className="custom-class">
        <span>Bar</span>
      </ActionBar>,
    );
    const container = screen.getByText('Bar').closest('div');
    expect(container).toHaveClass('custom-class');
  });

  it('has sticky positioning classes by default', () => {
    render(
      <ActionBar>
        <span>Sticky</span>
      </ActionBar>,
    );
    const container = screen.getByText('Sticky').closest('div');
    expect(container).toHaveClass('sticky');
    expect(container).toHaveClass('z-[600]');
    expect(container).toHaveClass('mx-auto');
  });

  it('forwards HTML attributes', () => {
    render(
      <ActionBar data-testid="action-bar" aria-label="floating action bar" role="group">
        <span>Content</span>
      </ActionBar>,
    );
    const el = screen.getByTestId('action-bar');
    expect(el).toHaveAttribute('aria-label', 'floating action bar');
    expect(el).toHaveAttribute('role', 'group');
  });
});

// Snapshot Tests
describe('ActionBar Snapshots', () => {
  it('matches snapshot for default render', () => {
    const { container } = render(
      <ActionBar>
        <span>Default</span>
      </ActionBar>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with custom class', () => {
    const { container } = render(
      <ActionBar className="extra px-6">
        <span>With class</span>
      </ActionBar>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
