import { render, screen } from '@testing-library/react';
import { IconBugReport, IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { IconButton } from './IconButton';

describe('IconButton', () => {
  it('should render a button element by default', () => {
    render(<IconButton icon={IconClose} aria-label="Close" />);
    const button = screen.getByRole('button', { name: 'Close' });
    expect(button).toBeInTheDocument();
    expect(button.tagName).toBe('BUTTON');
  });

  it('should apply default props', () => {
    render(<IconButton icon={IconClose} aria-label="Close" />);
    const button = screen.getByRole('button');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).not.toBeDisabled();
  });

  it('should render the provided icon', () => {
    render(<IconButton icon={IconClose} aria-label="Close" />);
    const button = screen.getByRole('button');
    const svg = button.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('should make the button square', () => {
    render(<IconButton icon={IconClose} size="lg" aria-label="Close" />);
    const button = screen.getByRole('button');
    const computedStyle = window.getComputedStyle(button);
    expect(computedStyle.width).toBe(computedStyle.height);
  });
});

// Snapshot Tests
describe('IconButton Snapshots', () => {
  const presets: Array<'filled' | 'border' | 'ghost'> = ['filled', 'border', 'ghost'];
  const sizes: Array<'xs' | 'sm' | 'md' | 'lg'> = ['xs', 'sm', 'md', 'lg'];

  describe('Variant: primary', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <IconButton
                variant="primary"
                preset={preset}
                size={size}
                icon={IconBugReport}
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <IconButton
                variant="primary"
                preset={preset}
                size={size}
                icon={IconBugReport}
                disabled
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('Variant: secondary', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <IconButton
                variant="secondary"
                preset={preset}
                size={size}
                icon={IconBugReport}
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <IconButton
                variant="secondary"
                preset={preset}
                size={size}
                icon={IconBugReport}
                disabled
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('Variant: danger', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <IconButton
                variant="danger"
                preset={preset}
                size={size}
                icon={IconBugReport}
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <IconButton
                variant="danger"
                preset={preset}
                size={size}
                icon={IconBugReport}
                disabled
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('Variant: success', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <IconButton
                variant="success"
                preset={preset}
                size={size}
                icon={IconBugReport}
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <IconButton
                variant="success"
                preset={preset}
                size={size}
                icon={IconBugReport}
                disabled
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('Variant: inverse', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <IconButton
                variant="inverse"
                preset={preset}
                size={size}
                icon={IconBugReport}
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <IconButton
                variant="inverse"
                preset={preset}
                size={size}
                icon={IconBugReport}
                disabled
                aria-label="Button"
              />,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });
});
