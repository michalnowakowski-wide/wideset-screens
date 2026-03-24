import { render, screen } from '@testing-library/react';
import { IconCheckCircle, IconClose } from 'src/icons';
import { describe, expect, it, vi } from 'vitest';

import { Tag } from './Tag';

describe('Tag', () => {
  describe('Basic rendering', () => {
    it('should render children correctly', () => {
      render(<Tag>Test Tag</Tag>);
      expect(screen.getByText('Test Tag')).toBeInTheDocument();
    });

    it('should merge custom className with default classes', () => {
      const { container } = render(<Tag className="custom-class">Test</Tag>);
      const tag = container.firstChild as HTMLElement;
      expect(tag).toHaveClass('custom-class');
    });

    it('should pass through HTML attributes', () => {
      render(
        <Tag data-testid="tag" aria-label="Test tag">
          Test
        </Tag>,
      );
      const tag = screen.getByTestId('tag');
      expect(tag).toHaveAttribute('data-testid', 'tag');
      expect(tag).toHaveAttribute('aria-label', 'Test tag');
    });
  });

  describe('Truncate prop', () => {
    const text = 'Very long text that should be truncated when it exceeds the container width';

    it('should truncate long text when truncate is true', () => {
      render(
        <Tag truncate className="w-32">
          {text}
        </Tag>,
      );
      const content = screen.getByText(text).closest('span');
      expect(content).toHaveClass('truncate');
    });
  });

  describe('Tag.Icon', () => {
    it('should render icon inside tag', () => {
      render(
        <Tag>
          <Tag.Icon Icon={IconCheckCircle} />
          Label
        </Tag>,
      );
      const svg = screen.getByText('Label').closest('div')?.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('Tag.IconButton', () => {
    it('should render icon button inside tag', () => {
      const handleClick = vi.fn();
      render(
        <Tag>
          Label
          <Tag.IconButton onClick={handleClick} Icon={IconClose} />
        </Tag>,
      );
      const buttons = screen.getAllByRole('button');
      const iconButton = buttons.find((btn) => btn.querySelector('svg'));
      expect(iconButton).toBeInTheDocument();
    });
  });
});

// Snapshot Tests
describe('Tag Snapshots', () => {
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
  const colors: Array<
    | 'brand'
    | 'red'
    | 'pink'
    | 'violet'
    | 'purple'
    | 'indigo'
    | 'blue'
    | 'cyan'
    | 'teal'
    | 'green'
    | 'lime'
    | 'yellow'
    | 'orange'
  > = [
    'brand',
    'red',
    'pink',
    'violet',
    'purple',
    'indigo',
    'blue',
    'cyan',
    'teal',
    'green',
    'lime',
    'yellow',
    'orange',
  ];
  const presets: Array<'filled' | 'border'> = ['filled', 'border'];

  describe('Size, Preset, and Rounded combinations', () => {
    sizes.forEach((size) => {
      presets.forEach((preset) => {
        [true, false].forEach((rounded) => {
          it(`matches snapshot for size ${size}, preset ${preset}, rounded ${rounded}`, () => {
            const { container } = render(
              <Tag size={size} preset={preset} rounded={rounded}>
                Label
              </Tag>,
            );
            expect(container.firstChild).toMatchSnapshot();
          });
        });
      });
    });
  });

  describe('Color variants', () => {
    colors.forEach((color) => {
      it(`matches snapshot for color ${color} with filled preset and without icon`, () => {
        const { container } = render(
          <Tag color={color} preset="filled">
            {color}
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });

      it(`matches snapshot for color ${color} with filled preset and icon`, () => {
        const { container } = render(
          <Tag color={color} preset="filled">
            <Tag.Icon Icon={IconCheckCircle} />
            {color}
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });

      it(`matches snapshot for color ${color} with border preset and without icon`, () => {
        const { container } = render(
          <Tag color={color} preset="border">
            {color}
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });

      it(`matches snapshot for color ${color} with border preset and icon`, () => {
        const { container } = render(
          <Tag color={color} preset="border">
            <Tag.Icon Icon={IconCheckCircle} />
            {color}
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('IconOnly variants', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for iconOnly size ${size}`, () => {
        const { container } = render(
          <Tag iconOnly size={size}>
            <Tag.Icon Icon={IconCheckCircle} />
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });

    presets.forEach((preset) => {
      it(`matches snapshot for iconOnly preset ${preset}`, () => {
        const { container } = render(
          <Tag iconOnly preset={preset}>
            <Tag.Icon Icon={IconCheckCircle} />
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('With Icon', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for tag with icon size ${size}`, () => {
        const { container } = render(
          <Tag size={size}>
            <Tag.Icon Icon={IconCheckCircle} />
            Label
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('With IconButton', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for tag with icon button size ${size}`, () => {
        const handleDelete = vi.fn();
        const { container } = render(
          <Tag size={size}>
            Label
            <Tag.IconButton onClick={handleDelete} Icon={IconClose} />
          </Tag>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Truncate', () => {
    it('matches snapshot for truncated tag', () => {
      const { container } = render(
        <Tag truncate className="w-32">
          Very long text that should be truncated
        </Tag>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot for truncated tag with icon', () => {
      const { container } = render(
        <Tag truncate className="w-32">
          <Tag.Icon Icon={IconCheckCircle} />
          Very long text that should be truncated
        </Tag>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
