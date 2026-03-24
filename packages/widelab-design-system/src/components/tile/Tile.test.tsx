import { render, screen } from '@testing-library/react';
import { IconChevronRight } from 'src/icons';
import { describe, expect, it, vi } from 'vitest';

import { Tile } from './Tile';

describe('Tile', () => {
  describe('Basic rendering', () => {
    it('should render tile with children', () => {
      render(<Tile>Content</Tile>);

      expect(screen.getByText('Content')).toBeInTheDocument();
    });

    it('should render tile with title, description, and icon', () => {
      const { container } = render(
        <Tile title="Tile Title" description="Tile Description" icon={IconChevronRight}>
          Content
        </Tile>,
      );

      expect(screen.getByText('Tile Title')).toBeInTheDocument();
      expect(screen.getByText('Tile Description')).toBeInTheDocument();
      expect(container.querySelectorAll('svg')).toHaveLength(1);
    });

    it('should have role="button" and be focusable', () => {
      render(
        <Tile data-testid="tile" onClick={vi.fn()}>
          Content
        </Tile>,
      );

      const tile = screen.getByTestId('tile');
      expect(tile).toHaveAttribute('role', 'button');
      expect(tile).toHaveAttribute('tabIndex', '0');
    });
  });

  describe('States', () => {
    it('should render disabled tile with aria-disabled', () => {
      render(
        <Tile disabled data-testid="tile">
          Content
        </Tile>,
      );

      const tile = screen.getByTestId('tile');
      expect(tile).toHaveAttribute('aria-disabled', 'true');
      expect(tile).toHaveAttribute('tabIndex', '-1');
    });

    it('should render selected tile', () => {
      render(
        <Tile selected={true} data-testid="tile">
          Content
        </Tile>,
      );

      const tile = screen.getByTestId('tile');
      expect(tile).toHaveAttribute('aria-selected', 'true');
    });
  });

  describe('Compound components', () => {
    it('should render full compound structure', () => {
      const { container } = render(
        <Tile>
          <Tile.Icon Icon={IconChevronRight} />
          <div className="flex-1">
            <Tile.Title>Title</Tile.Title>
            <Tile.Description>Description</Tile.Description>
          </div>
        </Tile>,
      );

      expect(screen.getByText('Title')).toBeInTheDocument();
      expect(screen.getByText('Description')).toBeInTheDocument();
      expect(container.querySelectorAll('svg')).toHaveLength(1);
    });
  });

  describe('Ref forwarding', () => {
    it('should forward ref to tile element', () => {
      const ref = vi.fn();

      render(
        <Tile ref={ref} data-testid="tile">
          Content
        </Tile>,
      );

      const tile = screen.getByTestId('tile');
      expect(ref).toHaveBeenCalledWith(tile);
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML attributes', () => {
      render(
        <Tile data-testid="tile" aria-label="Custom tile">
          Content
        </Tile>,
      );

      const tile = screen.getByTestId('tile');
      expect(tile).toHaveAttribute('aria-label', 'Custom tile');
    });
  });
});

describe('Tile Snapshots', () => {
  it('should match snapshot for tile with title, description, and icon', () => {
    const { container } = render(
      <Tile title="Title" description="Description" icon={IconChevronRight}>
        Content
      </Tile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot with full compound structure', () => {
    const { container } = render(
      <Tile>
        <Tile.Icon Icon={IconChevronRight} />
        <div className="flex-1">
          <Tile.Title>Title</Tile.Title>
          <Tile.Description>Description</Tile.Description>
        </div>
      </Tile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for disabled tile', () => {
    const { container } = render(
      <Tile disabled title="Disabled Tile" description="This tile is disabled">
        Content
      </Tile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for selected tile', () => {
    const { container } = render(
      <Tile selected={true} data-testid="tile">
        Content
      </Tile>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
