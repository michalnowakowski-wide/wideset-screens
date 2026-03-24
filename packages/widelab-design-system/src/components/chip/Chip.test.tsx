import { render, screen } from '@testing-library/react';
import { IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { Chip } from './Chip';

describe('Chip', () => {
  describe('Basic rendering', () => {
    it('should render chip with children', () => {
      render(<Chip>Test Chip</Chip>);
      expect(screen.getByText('Test Chip')).toBeInTheDocument();
    });

    it('should render with default props', () => {
      render(<Chip>Default</Chip>);
      const chip = screen.getByText('Default');
      expect(chip).toHaveAttribute('tabIndex', '0');
      expect(chip).not.toHaveAttribute('data-disabled');
      expect(chip).not.toHaveAttribute('aria-disabled');
    });

    it('should forward ref to div element', () => {
      const ref = { current: null };
      render(<Chip ref={ref}>Ref Test</Chip>);
      expect(ref.current).toBeInstanceOf(HTMLDivElement);
    });

    it('should render disabled chip', () => {
      render(<Chip disabled>Disabled</Chip>);
      const chip = screen.getByText('Disabled');
      expect(chip).toHaveAttribute('data-disabled');
      expect(chip).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML attributes', () => {
      render(
        <Chip data-testid="custom-chip" aria-label="Custom chip" className="custom-class">
          Chip
        </Chip>,
      );
      const chip = screen.getByTestId('custom-chip');
      expect(chip).toHaveAttribute('aria-label', 'Custom chip');
      expect(chip).toHaveClass('custom-class');
    });
  });

  describe('Chip.Icon', () => {
    it('should render icon inside chip', () => {
      render(
        <Chip>
          <Chip.Icon Icon={IconClose} />
          Chip with Icon
        </Chip>,
      );
      const svg = screen.getByText('Chip with Icon').closest('div')?.querySelector('svg');
      expect(svg).toBeInTheDocument();
      expect(screen.getByText('Chip with Icon')).toBeInTheDocument();
    });

    it('should forward className to icon', () => {
      render(
        <Chip>
          <Chip.Icon Icon={IconClose} className="custom-icon-class" />
          Label
        </Chip>,
      );
      const svg = screen.getByText('Label').closest('div')?.querySelector('svg');
      expect(svg).toHaveClass('custom-icon-class');
    });

    it('should throw error when used outside Chip', () => {
      expect(() => render(<Chip.Icon Icon={IconClose} />)).toThrow(
        'useChipContext must be used within a Chip',
      );
    });
  });
});

describe('Chip Snapshots', () => {
  const variants: Array<'primary' | 'secondary'> = ['primary', 'secondary'];
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];

  it('matches snapshot for default chip', () => {
    const { container } = render(<Chip>Default Chip</Chip>);
    expect(container.firstChild).toMatchSnapshot();
  });

  describe('Variants', () => {
    variants.forEach((variant) => {
      it(`matches snapshot for ${variant} variant`, () => {
        const { container } = render(<Chip variant={variant}>{variant} Chip</Chip>);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Sizes', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for ${size} size`, () => {
        const { container } = render(<Chip size={size}>{size} Chip</Chip>);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Disabled state', () => {
    it('matches snapshot for disabled chip', () => {
      const { container } = render(<Chip disabled>Disabled Chip</Chip>);
      expect(container.firstChild).toMatchSnapshot();
    });

    variants.forEach((variant) => {
      it(`matches snapshot for disabled ${variant} variant`, () => {
        const { container } = render(
          <Chip variant={variant} disabled>
            Disabled {variant}
          </Chip>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('With icon', () => {
    it('matches snapshot for chip with icon', () => {
      const { container } = render(
        <Chip>
          <Chip.Icon Icon={IconClose} />
          Chip with Icon
        </Chip>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    variants.forEach((variant) => {
      sizes.forEach((size) => {
        it(`matches snapshot for ${variant} ${size} with icon`, () => {
          const { container } = render(
            <Chip variant={variant} size={size}>
              <Chip.Icon Icon={IconClose} />
              {variant} {size}
            </Chip>,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });

  describe('Variant and size combinations', () => {
    variants.forEach((variant) => {
      sizes.forEach((size) => {
        it(`matches snapshot for ${variant} variant with ${size} size`, () => {
          const { container } = render(
            <Chip variant={variant} size={size}>
              {variant} {size}
            </Chip>,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });
});
