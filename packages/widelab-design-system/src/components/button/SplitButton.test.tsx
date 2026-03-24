import { render, screen } from '@testing-library/react';
import { IconArrowDown, IconBugReport, IconClose } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { SplitButton } from './SplitButton';

describe('SplitButton', () => {
  describe('Basic rendering', () => {
    it('should render a button element by default', () => {
      render(<SplitButton icon={IconArrowDown}>Click me</SplitButton>);
      const button = screen.getByRole('button', { name: 'Click me' });
      expect(button).toBeInTheDocument();
      expect(button.tagName).toBe('BUTTON');
    });

    it('should render the provided icon', () => {
      render(<SplitButton icon={IconArrowDown}>Button</SplitButton>);
      const button = screen.getByRole('button');
      const svg = button.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Sub-components', () => {
    it('should render with SplitButton.Icon sub-component', () => {
      render(
        <SplitButton icon={IconArrowDown}>
          <SplitButton.Icon Icon={IconClose} />
          Button
        </SplitButton>,
      );
      const button = screen.getByRole('button');
      const svgs = button.querySelectorAll('svg');
      expect(svgs.length).toBeGreaterThan(0);
    });

    it('should render with SplitButton.TruncatedText sub-component', () => {
      render(
        <SplitButton icon={IconArrowDown}>
          <SplitButton.TruncatedText>
            Long button text that should be truncated
          </SplitButton.TruncatedText>
        </SplitButton>,
      );
      expect(screen.getByText('Long button text that should be truncated')).toBeInTheDocument();
    });

    it('should render with both Icon and TruncatedText sub-components', () => {
      render(
        <SplitButton icon={IconArrowDown}>
          <SplitButton.Icon Icon={IconClose} />
          <SplitButton.TruncatedText>Button with icon</SplitButton.TruncatedText>
        </SplitButton>,
      );
      expect(screen.getByText('Button with icon')).toBeInTheDocument();
      const button = screen.getByRole('button');
      const svgs = button.querySelectorAll('svg');
      expect(svgs.length).toBeGreaterThan(0);
    });
  });

  describe('Icon prop', () => {
    it('should render different icons', () => {
      const { rerender } = render(<SplitButton icon={IconArrowDown}>Button</SplitButton>);
      let button = screen.getByRole('button');
      expect(button.querySelector('svg')).toBeInTheDocument();

      rerender(<SplitButton icon={IconClose}>Button</SplitButton>);
      button = screen.getByRole('button');
      expect(button.querySelector('svg')).toBeInTheDocument();
    });
  });
});

// Snapshot Tests
describe('SplitButton Snapshots', () => {
  const presets: Array<'filled' | 'border'> = ['filled', 'border'];
  const sizes: Array<'xs' | 'sm' | 'md' | 'lg'> = ['xs', 'sm', 'md', 'lg'];

  describe('Variant: primary', () => {
    presets.forEach((preset) => {
      describe(`Preset: ${preset}`, () => {
        sizes.forEach((size) => {
          it(`matches snapshot for ${preset} ${size}`, () => {
            const { container } = render(
              <SplitButton variant="primary" preset={preset} size={size} icon={IconArrowDown}>
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <SplitButton
                variant="primary"
                preset={preset}
                size={size}
                icon={IconArrowDown}
                disabled
              >
                Button
              </SplitButton>,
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
              <SplitButton variant="secondary" preset={preset} size={size} icon={IconArrowDown}>
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <SplitButton
                variant="secondary"
                preset={preset}
                size={size}
                icon={IconArrowDown}
                disabled
              >
                Button
              </SplitButton>,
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
              <SplitButton variant="danger" preset={preset} size={size} icon={IconArrowDown}>
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <SplitButton
                variant="danger"
                preset={preset}
                size={size}
                icon={IconArrowDown}
                disabled
              >
                Button
              </SplitButton>,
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
              <SplitButton variant="success" preset={preset} size={size} icon={IconArrowDown}>
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <SplitButton
                variant="success"
                preset={preset}
                size={size}
                icon={IconArrowDown}
                disabled
              >
                Button
              </SplitButton>,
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
              <SplitButton variant="inverse" preset={preset} size={size} icon={IconArrowDown}>
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });

          it(`matches snapshot for ${preset} ${size} disabled`, () => {
            const { container } = render(
              <SplitButton
                variant="inverse"
                preset={preset}
                size={size}
                icon={IconArrowDown}
                disabled
              >
                Button
              </SplitButton>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('With sub-components', () => {
    it('matches snapshot with icon', () => {
      const { container } = render(
        <SplitButton variant="primary" preset="filled" icon={IconArrowDown}>
          <SplitButton.Icon Icon={IconBugReport} />
          Button
        </SplitButton>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with truncated text', () => {
      const { container } = render(
        <SplitButton variant="primary" preset="filled" icon={IconArrowDown}>
          <SplitButton.TruncatedText>Long text that should be truncated</SplitButton.TruncatedText>
        </SplitButton>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with icon and truncated text', () => {
      const { container } = render(
        <SplitButton variant="primary" preset="filled" icon={IconArrowDown}>
          <SplitButton.Icon Icon={IconBugReport} />
          <SplitButton.TruncatedText>Button with icon and truncated text</SplitButton.TruncatedText>
        </SplitButton>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
