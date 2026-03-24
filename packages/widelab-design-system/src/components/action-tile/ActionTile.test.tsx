import { render, screen } from '@testing-library/react';
import { IconBugReport, IconChevronRight } from 'src/icons';
import { describe, expect, it, vi } from 'vitest';

import { ActionTile } from './ActionTile';
import { ActionTileProps } from './ActionTile.types';

const variants: ActionTileProps['style'][] = ['border', 'filled'];

describe('ActionTile', () => {
  describe('Basic rendering', () => {
    it('should render action tile with children', () => {
      render(<ActionTile>Content</ActionTile>);

      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('should render action tile with title, subtitle, and action', () => {
      const { container } = render(
        <ActionTile
          title="Tile Title"
          description="Tile Description"
          entity={IconBugReport}
          icon={IconChevronRight}
        >
          Content
        </ActionTile>,
      );

      expect(screen.getByText('Tile Title')).toBeInTheDocument();
      expect(screen.getByText('Tile Description')).toBeInTheDocument();
      expect(container.querySelectorAll('svg')).toHaveLength(2);
    });
  });

  describe('Compound components', () => {
    it('should render full compound structure', () => {
      const { container } = render(
        <ActionTile>
          <ActionTile.Entity Icon={IconBugReport} />
          <div className="flex-1">
            <ActionTile.Title>Title</ActionTile.Title>
            <ActionTile.Description>Description</ActionTile.Description>
          </div>
          <ActionTile.Icon Icon={IconChevronRight} />
        </ActionTile>,
      );

      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(container.querySelectorAll('svg')).toHaveLength(2);
    });
  });

  describe('Ref forwarding', () => {
    it('should forward ref to tile element', () => {
      const ref = vi.fn();

      render(
        <ActionTile ref={ref} data-testid="tile">
          Content
        </ActionTile>,
      );

      const tile = screen.getByTestId('tile');
      expect(ref).toHaveBeenCalledWith(tile);
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML attributes', () => {
      render(
        <ActionTile data-testid="tile" aria-label="Custom tile">
          Content
        </ActionTile>,
      );

      const tile = screen.getByTestId('tile');
      expect(tile).toHaveAttribute('aria-label', 'Custom tile');
    });
  });
});

describe('ActionTile Snapshots', () => {
  it('should match snapshot for action tile with title, description, entity, and icon', () => {
    const { container } = render(
      <ActionTile
        title="Title"
        description="Description"
        entity={IconBugReport}
        icon={IconChevronRight}
      >
        Content
      </ActionTile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it.each(variants)('should match snapshot for variant="%s"', (variant) => {
    const { container } = render(<ActionTile style={variant}>Content</ActionTile>);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot with full compound structure', () => {
    const { container } = render(
      <ActionTile>
        <ActionTile.Entity Icon={IconBugReport} />
        <div className="flex-1">
          <ActionTile.Title>Title</ActionTile.Title>
          <ActionTile.Description>Description</ActionTile.Description>
        </div>
        <ActionTile.Icon Icon={IconChevronRight} />
      </ActionTile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
