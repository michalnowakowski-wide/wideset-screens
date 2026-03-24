import { render, screen } from '@testing-library/react';
import { IconCheckCircle, IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { SegmentedControl } from './SegmentedControl';

describe('SegmentedControl', () => {
  describe('Basic rendering', () => {
    it('should render segmented control with items', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
        </SegmentedControl>,
      );

      expect(screen.getByText('Item 1')).toBeInTheDocument();
      expect(screen.getByText('Item 2')).toBeInTheDocument();
    });

    it('should render with default value selected', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
        </SegmentedControl>,
      );

      const item1 = screen.getByRole('radio', { name: 'Item 1' });
      const item2 = screen.getByRole('radio', { name: 'Item 2' });

      expect(item1).toHaveAttribute('data-state', 'on');
      expect(item2).toHaveAttribute('data-state', 'off');
    });

    it('should merge custom className with default classes', () => {
      const { container } = render(
        <SegmentedControl className="custom-class" defaultValue="item-1">
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
        </SegmentedControl>,
      );

      expect(container.firstChild).toHaveClass('custom-class');
    });
  });

  describe('Disabled state', () => {
    it('should disable all items when disabled prop is true', () => {
      render(
        <SegmentedControl defaultValue="item-1" disabled>
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
        </SegmentedControl>,
      );

      const item1 = screen.getByRole('radio', { name: 'Item 1' });
      const item2 = screen.getByRole('radio', { name: 'Item 2' });

      expect(item1).toBeDisabled();
      expect(item2).toBeDisabled();
    });

    it('should disable individual item when disabled prop is on item', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2" disabled>
            Item 2
          </SegmentedControl.Item>
        </SegmentedControl>,
      );

      const item1 = screen.getByRole('radio', { name: 'Item 1' });
      const item2 = screen.getByRole('radio', { name: 'Item 2' });

      expect(item1).not.toBeDisabled();
      expect(item2).toBeDisabled();
    });
  });

  describe('Icon support', () => {
    it('should render item with Icon prop', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1" Icon={IconCheckCircle} />
          <SegmentedControl.Item value="item-2" Icon={IconClose} />
        </SegmentedControl>,
      );

      const items = screen.getAllByRole('radio');
      expect(items).toHaveLength(2);
      expect(items[0].querySelector('svg')).toBeInTheDocument();
      expect(items[1].querySelector('svg')).toBeInTheDocument();
    });

    it('should render item with Icon subcomponent', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1">
            <SegmentedControl.Icon Icon={IconCheckCircle} />
          </SegmentedControl.Item>
          <SegmentedControl.Item value="item-2">
            <SegmentedControl.Icon Icon={IconClose} />
          </SegmentedControl.Item>
        </SegmentedControl>,
      );

      const items = screen.getAllByRole('radio');
      expect(items).toHaveLength(2);
      expect(items[0].querySelector('svg')).toBeInTheDocument();
      expect(items[1].querySelector('svg')).toBeInTheDocument();
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML attributes to item and merge custom classes', () => {
      render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item
            value="item-1"
            data-testid="custom-item"
            aria-label="Custom Item"
            className="custom-class"
          >
            Item 1
          </SegmentedControl.Item>
        </SegmentedControl>,
      );

      const item = screen.getByTestId('custom-item');
      expect(item).toHaveAttribute('aria-label', 'Custom Item');
      expect(item).toHaveClass('custom-class');
    });
  });
});

describe('SegmentedControl Snapshots', () => {
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
  const variants: Array<'regular' | 'fullWidth'> = ['regular', 'fullWidth'];

  describe('Size variants', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for size ${size}`, () => {
        const { container } = render(
          <SegmentedControl size={size} defaultValue="item-1">
            <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
            <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
          </SegmentedControl>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Layout variants', () => {
    variants.forEach((variant) => {
      it(`matches snapshot for variant ${variant}`, () => {
        const { container } = render(
          <SegmentedControl variant={variant} defaultValue="item-1">
            <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
            <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
          </SegmentedControl>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Size and variant combinations', () => {
    sizes.forEach((size) => {
      variants.forEach((variant) => {
        it(`matches snapshot for size ${size} and variant ${variant}`, () => {
          const { container } = render(
            <SegmentedControl size={size} variant={variant} defaultValue="item-1">
              <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
              <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
              <SegmentedControl.Item value="item-3">Item 3</SegmentedControl.Item>
            </SegmentedControl>,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });

  describe('Disabled state', () => {
    it('matches snapshot for disabled control', () => {
      const { container } = render(
        <SegmentedControl defaultValue="item-1" disabled>
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2">Item 2</SegmentedControl.Item>
        </SegmentedControl>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for disabled item', () => {
      const { container } = render(
        <SegmentedControl defaultValue="item-1">
          <SegmentedControl.Item value="item-1">Item 1</SegmentedControl.Item>
          <SegmentedControl.Item value="item-2" disabled>
            Item 2
          </SegmentedControl.Item>
        </SegmentedControl>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  describe('With icons', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for icon items with size ${size}`, () => {
        const { container } = render(
          <SegmentedControl size={size} defaultValue="item-1">
            <SegmentedControl.Item value="item-1" Icon={IconCheckCircle} />
            <SegmentedControl.Item value="item-2" Icon={IconClose} />
          </SegmentedControl>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });

    sizes.forEach((size) => {
      it(`matches snapshot for Icon subcomponent with size ${size}`, () => {
        const { container } = render(
          <SegmentedControl size={size} defaultValue="item-1">
            <SegmentedControl.Item value="item-1">
              <SegmentedControl.Icon Icon={IconCheckCircle} />
            </SegmentedControl.Item>
            <SegmentedControl.Item value="item-2">
              <SegmentedControl.Icon Icon={IconClose} />
            </SegmentedControl.Item>
          </SegmentedControl>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });
});
