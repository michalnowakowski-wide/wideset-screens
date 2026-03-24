import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Sidebar } from './Sidebar';

describe('Sidebar', () => {
  describe('Sidebar.Root', () => {
    describe('Basic rendering', () => {
      it('should render children', () => {
        render(
          <Sidebar.Root>
            <div>Test content</div>
          </Sidebar.Root>,
        );
        expect(screen.getByText('Test content')).toBeInTheDocument();
      });

      it('should apply custom className', () => {
        const { container } = render(
          <Sidebar.Root className="custom-class">
            <div>Content</div>
          </Sidebar.Root>,
        );
        const root = container.firstChild as HTMLElement;
        expect(root).toHaveClass('custom-class');
      });
    });

    describe('Uncontrolled mode', () => {
      it('should start expanded by default', () => {
        const { container } = render(
          <Sidebar.Root>
            <div>Content</div>
          </Sidebar.Root>,
        );
        const root = container.firstChild as HTMLElement;
        expect(root).toHaveAttribute('aria-expanded', 'true');
      });

      it('should start collapsed when defaultCollapsed is true', () => {
        const { container } = render(
          <Sidebar.Root defaultCollapsed>
            <div>Content</div>
          </Sidebar.Root>,
        );
        const root = container.firstChild as HTMLElement;
        expect(root).toHaveAttribute('aria-expanded', 'false');
      });

      it('should call onCollapsedChange when state changes', async () => {
        const handleChange = vi.fn();
        const user = userEvent.setup();
        render(
          <Sidebar.Root onCollapsedChange={handleChange}>
            <Sidebar.Trigger />
          </Sidebar.Root>,
        );
        const trigger = screen.getByRole('button');
        await user.click(trigger);
        expect(handleChange).toHaveBeenCalledWith(true);
      });
    });

    describe('Controlled mode', () => {
      it('should respect collapsed prop when true', () => {
        const { container } = render(
          <Sidebar.Root collapsed>
            <div>Content</div>
          </Sidebar.Root>,
        );
        const root = container.firstChild as HTMLElement;
        expect(root).toHaveAttribute('aria-expanded', 'false');
      });

      it('should respect collapsed prop when false', () => {
        const { container } = render(
          <Sidebar.Root collapsed={false}>
            <div>Content</div>
          </Sidebar.Root>,
        );
        const root = container.firstChild as HTMLElement;
        expect(root).toHaveAttribute('aria-expanded', 'true');
      });

      it('should call onCollapsedChange when toggled', async () => {
        const handleChange = vi.fn();
        const user = userEvent.setup();
        render(
          <Sidebar.Root collapsed={false} onCollapsedChange={handleChange}>
            <Sidebar.Trigger />
          </Sidebar.Root>,
        );
        const trigger = screen.getByRole('button');
        await user.click(trigger);
        expect(handleChange).toHaveBeenCalledWith(true);
      });
    });
  });

  describe('Sidebar.Section', () => {
    it('should render expandedContent when sidebar is expanded', () => {
      render(
        <Sidebar.Root collapsed={false}>
          <Sidebar.Section
            expandedContent={<div>Expanded Content</div>}
            collapsedContent={<div>Collapsed Content</div>}
          />
        </Sidebar.Root>,
      );
      expect(screen.getByText('Expanded Content')).toBeInTheDocument();
      expect(screen.queryByText('Collapsed Content')).not.toBeInTheDocument();
    });

    it('should render collapsedContent when sidebar is collapsed', () => {
      render(
        <Sidebar.Root collapsed>
          <Sidebar.Section
            expandedContent={<div>Expanded Content</div>}
            collapsedContent={<div>Collapsed Content</div>}
          />
        </Sidebar.Root>,
      );
      expect(screen.getByText('Collapsed Content')).toBeInTheDocument();
      expect(screen.queryByText('Expanded Content')).not.toBeInTheDocument();
    });

    it('should apply className to wrapper', () => {
      const { container } = render(
        <Sidebar.Root>
          <Sidebar.Section expandedContent={<div>Content</div>} className="custom-wrapper" />
        </Sidebar.Root>,
      );
      const wrapper = container.querySelector('.custom-wrapper');
      expect(wrapper).toBeInTheDocument();
    });
  });

  describe('Sidebar.Trigger', () => {
    it('should render a button', () => {
      render(
        <Sidebar.Root>
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('should have correct aria-label when expanded', () => {
      render(
        <Sidebar.Root collapsed={false}>
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Collapse sidebar');
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });

    it('should have correct aria-label when collapsed', () => {
      render(
        <Sidebar.Root collapsed>
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('aria-label', 'Expand sidebar');
      expect(button).toHaveAttribute('aria-expanded', 'false');
    });

    it('should toggle sidebar state when clicked', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <Sidebar.Root defaultCollapsed={false}>
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      const root = container.firstChild as HTMLElement;
      const trigger = screen.getByRole('button');

      expect(root).toHaveAttribute('aria-expanded', 'true');
      await user.click(trigger);
      expect(root).toHaveAttribute('aria-expanded', 'false');
    });

    it('should call custom onClick handler', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <Sidebar.Root>
          <Sidebar.Trigger onClick={handleClick} />
        </Sidebar.Root>,
      );
      const trigger = screen.getByRole('button');
      await user.click(trigger);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('should work with asChild prop', () => {
      render(
        <Sidebar.Root>
          <Sidebar.Trigger asChild>
            <button>Custom Button</button>
          </Sidebar.Trigger>
        </Sidebar.Root>,
      );
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('Custom Button');
      expect(button).toHaveAttribute('aria-label', 'Collapse sidebar');
      expect(button).toHaveAttribute('aria-expanded', 'true');
    });
  });

  describe('Sidebar compound component', () => {
    it('should update all sections when toggled', async () => {
      const user = userEvent.setup();
      render(
        <Sidebar.Root defaultCollapsed={false}>
          <Sidebar.Section
            expandedContent={<div>Expanded 1</div>}
            collapsedContent={<div>Collapsed 1</div>}
          />
          <Sidebar.Section
            expandedContent={<div>Expanded 2</div>}
            collapsedContent={<div>Collapsed 2</div>}
          />
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );

      expect(screen.getByText('Expanded 1')).toBeInTheDocument();
      expect(screen.getByText('Expanded 2')).toBeInTheDocument();

      const trigger = screen.getByRole('button');
      await user.click(trigger);

      expect(screen.getByText('Collapsed 1')).toBeInTheDocument();
      expect(screen.getByText('Collapsed 2')).toBeInTheDocument();
      expect(screen.queryByText('Expanded 1')).not.toBeInTheDocument();
      expect(screen.queryByText('Expanded 2')).not.toBeInTheDocument();
    });
  });

  // Snapshot Tests
  describe('Sidebar Snapshots', () => {
    it('matches snapshot for expanded sidebar', () => {
      const { container } = render(
        <Sidebar.Root collapsed={false}>
          <Sidebar.Section expandedContent={<div>Section 1</div>} />
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for collapsed sidebar', () => {
      const { container } = render(
        <Sidebar.Root collapsed>
          <Sidebar.Section
            expandedContent={<div>Expanded</div>}
            collapsedContent={<div>Collapsed</div>}
          />
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for sidebar with multiple sections', () => {
      const { container } = render(
        <Sidebar.Root>
          <Sidebar.Section expandedContent={<div>Section 1</div>} />
          <Sidebar.Section
            expandedContent={<div>Section 2</div>}
            collapsedContent={<div>Section 2 Collapsed</div>}
          />
          <Sidebar.Section expandedContent={<div>Section 3</div>} />
          <Sidebar.Trigger />
        </Sidebar.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for sidebar with className', () => {
      const { container } = render(
        <Sidebar.Root>
          <Sidebar.Section expandedContent={<div>Content</div>} className="custom-wrapper" />
        </Sidebar.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
