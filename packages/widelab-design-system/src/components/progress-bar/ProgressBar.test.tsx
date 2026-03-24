import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProgressBar } from './ProgressBar';

describe('ProgressBar', () => {
  it('renders with default props', () => {
    const { container } = render(<ProgressBar value={50} />);
    const progressBar = container.querySelector('[role="progressbar"]');
    expect(progressBar).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const { container } = render(<ProgressBar className="custom-class" value={50} />);
    const progressRoot = container.querySelector('.custom-class');
    expect(progressRoot).toBeInTheDocument();
  });

  it('renders label when provided', () => {
    const { getByText } = render(<ProgressBar label="Progress Label" value={50} />);
    expect(getByText('Progress Label')).toBeInTheDocument();
  });

  it('shows percentage when label is provided', () => {
    const { getByText } = render(<ProgressBar label="Progress" value={33} />);
    expect(getByText('33%')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    const { getByText } = render(<ProgressBar description="Progress description" value={50} />);
    expect(getByText('Progress description')).toBeInTheDocument();
  });

  it('shows icon in helper text for success variant', () => {
    const { container } = render(
      <ProgressBar variant="success" description="Success message" value={50} />,
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('shows icon in helper text for error variant', () => {
    const { container } = render(
      <ProgressBar variant="error" description="Error message" value={50} />,
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('does not show icon for default variant', () => {
    const { container } = render(
      <ProgressBar variant="default" description="Default message" value={50} />,
    );
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('applies correct transform style based on value', () => {
    const { container } = render(<ProgressBar value={75} />);
    const indicator = container.querySelector('.transition-all');
    expect(indicator).toHaveStyle('transform: translateX(-25%)');
  });

  it('clamps values below 0 to 0', () => {
    const { container } = render(<ProgressBar value={-10} />);
    const indicator = container.querySelector('.transition-all');
    expect(indicator).toHaveStyle('transform: translateX(-100%)');
  });

  it('shows 0% label when value is below 0', () => {
    const { getByText } = render(<ProgressBar label="Progress" value={-10} />);
    expect(getByText('0%')).toBeInTheDocument();
  });

  it('clamps values above 100 to 100', () => {
    const { container } = render(<ProgressBar value={150} />);
    const indicator = container.querySelector('.transition-all');
    expect(indicator).toHaveStyle('transform: translateX(-0%)');
  });

  it('shows 100% label when value is above 100', () => {
    const { getByText } = render(<ProgressBar label="Progress" value={150} />);
    expect(getByText('100%')).toBeInTheDocument();
  });

  it('handles undefined value gracefully', () => {
    const { container } = render(<ProgressBar />);
    const indicator = container.querySelector('.transition-all');
    expect(indicator).toHaveStyle('transform: translateX(-100%)');
  });

  it('forwards HTML attributes', () => {
    const { container } = render(
      <ProgressBar data-testid="test-progress" aria-label="Progress indicator" value={50} />,
    );
    const progressBar = container.querySelector('[data-testid="test-progress"]');
    expect(progressBar).toHaveAttribute('aria-label', 'Progress indicator');
  });

  it('renders complete component with all props', () => {
    const { getByText, container } = render(
      <ProgressBar
        label="Upload Progress"
        description="Uploading files..."
        variant="success"
        value={85}
        className="custom-progress"
      />,
    );

    expect(getByText('Upload Progress')).toBeInTheDocument();
    expect(getByText('85%')).toBeInTheDocument();
    expect(getByText('Uploading files...')).toBeInTheDocument();
    expect(container.querySelector('.custom-progress')).toBeInTheDocument();
    expect(container.querySelector('.bg-sentiment-border-positive')).toBeInTheDocument();
  });
});

// Snapshot Tests
describe('ProgressBar Snapshots', () => {
  it('matches snapshot for default progress bar', () => {
    const { container } = render(<ProgressBar value={50} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for all variants', () => {
    const variants = ['default', 'success', 'error'] as const;

    variants.forEach((variant) => {
      const { container } = render(<ProgressBar variant={variant} value={50} />);
      expect(container.firstChild).toMatchSnapshot(`ProgressBar with ${variant} variant`);
    });
  });

  it('matches snapshot for progress bar with label', () => {
    const { container } = render(<ProgressBar label="Progress" value={75} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for progress bar with description', () => {
    const { container } = render(<ProgressBar description="Loading data..." value={30} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for complete progress bar', () => {
    const { container } = render(
      <ProgressBar
        label="File Upload"
        description="Uploading files to server..."
        variant="success"
        value={90}
        className="custom-class"
      />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
