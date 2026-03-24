import { render, screen } from '@testing-library/react';
import SvgBugReport from 'src/icons/BugReport';
import { describe, expect, it } from 'vitest';

import { Badge } from './Badge';
import { BadgeProps } from './Badge.types';

const sizes: BadgeProps['size'][] = ['sm', 'md', 'lg'];
const colors: BadgeProps['color'][] = ['negative', 'positive', 'notice', 'info', 'neutral'];
const shapes: BadgeProps['shape'][] = ['square', 'round'];
const emphases: BadgeProps['emphasis'][] = ['low', 'high'];

describe('Badge', () => {
  it('should render badge with text', () => {
    render(<Badge>Label</Badge>);

    expect(screen.getByText('Label')).toBeInTheDocument();
  });

  it('should render badge with icon', () => {
    render(
      <Badge data-testid="badge">
        <Badge.Icon Icon={SvgBugReport} data-testid="badge-icon" />
        Label
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toBeInTheDocument();
    expect(screen.getByTestId('badge-icon')).toBeInTheDocument();
    expect(screen.getByText('Label')).toBeInTheDocument();
  });

  it('should allow to pass additional props to the element', () => {
    render(
      <Badge className="custom-class" data-testid="badge" aria-label="Custom badge">
        Label
      </Badge>,
    );

    expect(screen.getByTestId('badge')).toHaveClass('custom-class');
    expect(screen.getByTestId('badge')).toHaveAttribute('aria-label', 'Custom badge');
  });

  it('should match snapshot for default badge', () => {
    const { container } = render(<Badge>Label</Badge>);
    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for badge with icon', () => {
    const { container } = render(
      <Badge>
        <Badge.Icon Icon={SvgBugReport} />
        Label
      </Badge>,
    );
    expect(container).toMatchSnapshot();
  });

  it.each(sizes)('should match snapshot for size="%s"', (size) => {
    const { container } = render(<Badge size={size}>Label</Badge>);
    expect(container).toMatchSnapshot();
  });

  it.each(colors)('should match snapshot for color="%s"', (color) => {
    const { container } = render(<Badge color={color}>Label</Badge>);
    expect(container).toMatchSnapshot();
  });

  it.each(shapes)('should match snapshot for shape="%s"', (shape) => {
    const { container } = render(<Badge shape={shape}>Label</Badge>);
    expect(container).toMatchSnapshot();
  });

  it.each(emphases)('should match snapshot for emphasis="%s"', (emphasis) => {
    const { container } = render(<Badge emphasis={emphasis}>Label</Badge>);
    expect(container).toMatchSnapshot();
  });
});
