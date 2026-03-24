import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Search } from './Search';

describe('Search Snapshots', () => {
  const presets = ['border', 'ghost'] as const;
  const sizes = ['sm', 'md', 'lg'] as const;
  const variants = ['primary', 'danger'] as const;

  describe('Preset and size', () => {
    presets.forEach((preset) => {
      sizes.forEach((size) => {
        it(`matches snapshot for preset ${preset} size ${size}`, () => {
          const { container } = render(
            <Search preset={preset} size={size} placeholder="Search..." />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });

  describe('Variant', () => {
    variants.forEach((variant) => {
      it(`matches snapshot for variant ${variant}`, () => {
        const { container } = render(<Search variant={variant} placeholder="Search..." />);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('States', () => {
    it('matches snapshot when disabled', () => {
      const { container } = render(<Search disabled placeholder="Search..." />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with clearable and value', () => {
      const { container } = render(
        <Search clearable defaultValue="query" placeholder="Search..." />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with custom className', () => {
      const { container } = render(<Search className="w-full" placeholder="Search..." />);
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
