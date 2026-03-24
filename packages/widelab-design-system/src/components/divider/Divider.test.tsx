import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Divider } from './Divider';

describe('Divider', () => {
  it('should render with text', () => {
    render(<Divider text="Test Divider" />);
    expect(screen.getByText('Test Divider')).toBeInTheDocument();
  });

  it('should render without text', () => {
    render(<Divider />);
    const span = screen.getByRole('separator').querySelector('span');
    expect(span).toBeNull();
  });

  it('should merge custom className with default classes', () => {
    render(<Divider className="custom-class" text="Test" />);
    const divider = screen.getByRole('separator');
    expect(divider).toHaveClass('custom-class');
  });

  it('should pass through HTML attributes', () => {
    render(<Divider data-testid="divider" aria-label="Section divider" text="Test" />);
    const divider = screen.getByTestId('divider');
    expect(divider).toHaveAttribute('data-testid', 'divider');
    expect(divider).toHaveAttribute('aria-label', 'Section divider');
  });

  it('should handle data attributes', () => {
    render(<Divider data-section="content" text="Test" />);
    const divider = screen.getByRole('separator');
    expect(divider).toHaveAttribute('data-section', 'content');
  });
});

// Snapshot Tests
describe('Divider Snapshots', () => {
  const textAligns: Array<'left' | 'center' | 'right'> = ['left', 'center', 'right'];
  const styles: Array<'solid' | 'dashed'> = ['solid', 'dashed'];
  const emphasises: Array<'thin' | 'default' | 'bold'> = ['thin', 'default', 'bold'];
  const weights: Array<'subtle' | 'base' | 'strong'> = ['subtle', 'base', 'strong'];

  it('matches snapshot without text', () => {
    const { container } = render(<Divider />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with text', () => {
    const { container } = render(<Divider text="Divider" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  describe('Text alignments', () => {
    textAligns.forEach((textAlign) => {
      it(`matches snapshot for textAlign ${textAlign}`, () => {
        const { container } = render(<Divider text="Divider" textAlign={textAlign} />);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Styles', () => {
    styles.forEach((style) => {
      it(`matches snapshot for style ${style}`, () => {
        const { container } = render(<Divider text="Divider" style={style} />);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Emphasis variants', () => {
    emphasises.forEach((emphasis) => {
      it(`matches snapshot for emphasis ${emphasis}`, () => {
        const { container } = render(<Divider text="Divider" emphasis={emphasis} />);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Weight variants', () => {
    weights.forEach((weight) => {
      it(`matches snapshot for weight ${weight}`, () => {
        const { container } = render(<Divider text="Divider" weight={weight} />);
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });
});
