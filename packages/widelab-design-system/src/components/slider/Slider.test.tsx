import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Slider } from './Slider';

describe('Slider', () => {
  describe('Basic rendering', () => {
    it('should render slider', () => {
      render(<Slider />);

      expect(screen.getByRole('slider')).toBeInTheDocument();
    });

    it('should render single slider with one thumb by default', () => {
      render(<Slider />);

      const thumbs = screen.getAllByLabelText('Slider thumb');
      expect(thumbs).toHaveLength(1);
    });

    it('should render range slider with two thumbs', () => {
      render(<Slider type="range" />);

      const thumbs = screen.getAllByLabelText('Slider thumb');
      expect(thumbs).toHaveLength(2);
    });

    it('should render with custom min and max values', () => {
      render(<Slider min={10} max={50} />);

      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuemin', '10');
      expect(slider).toHaveAttribute('aria-valuemax', '50');
    });
  });

  describe('Labels', () => {
    it('should render labels at bottom position', () => {
      render(<Slider min={0} max={100} labels="bottom" />);

      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('should render label on left side only', () => {
      render(<Slider min={0} max={100} labels="left" />);

      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.queryByText('100')).not.toBeInTheDocument();
    });

    it('should render label on right side only', () => {
      render(<Slider min={0} max={100} labels="right" />);

      expect(screen.queryByText('0')).not.toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });

    it('should render labels on both sides', () => {
      render(<Slider min={0} max={100} labels="side" />);

      expect(screen.getByText('0')).toBeInTheDocument();
      expect(screen.getByText('100')).toBeInTheDocument();
    });
  });

  describe('Controlled and uncontrolled modes', () => {
    it('should work as uncontrolled component with defaultValue', () => {
      render(<Slider defaultValue={[50]} />);

      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '50');
    });

    it('should work as controlled component with value', () => {
      render(<Slider value={[75]} />);

      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('aria-valuenow', '75');
    });

    it('should call onValueChange when value changes', async () => {
      const handleValueChange = vi.fn();
      const user = userEvent.setup();

      render(<Slider defaultValue={[50]} onValueChange={handleValueChange} />);

      const slider = screen.getByRole('slider');
      slider.focus();
      await user.keyboard('{ArrowRight}');

      expect(handleValueChange).toHaveBeenCalled();
    });
  });

  describe('States', () => {
    it('should render disabled slider', () => {
      render(<Slider disabled />);

      const slider = screen.getByRole('slider');
      expect(slider).toHaveAttribute('data-disabled', '');
    });

    it('should not allow interaction when disabled', async () => {
      const handleValueChange = vi.fn();
      const user = userEvent.setup();

      render(<Slider disabled defaultValue={[50]} onValueChange={handleValueChange} />);

      const slider = screen.getByRole('slider');
      slider.focus();
      await user.keyboard('{ArrowRight}');

      expect(handleValueChange).not.toHaveBeenCalled();
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML attributes', () => {
      render(<Slider data-testid="custom-slider" aria-label="Volume" className="custom-class" />);

      const slider = screen.getByTestId('custom-slider');
      expect(slider).toHaveAttribute('aria-label', 'Volume');
    });
  });
});

describe('Slider Snapshots', () => {
  it('should match snapshot for default single slider', () => {
    const { container } = render(<Slider defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for range slider', () => {
    const { container } = render(<Slider type="range" defaultValue={[25, 75]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for slider with bottom labels', () => {
    const { container } = render(<Slider min={0} max={100} labels="bottom" defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for slider with side labels', () => {
    const { container } = render(<Slider min={0} max={100} labels="side" defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for slider with left label', () => {
    const { container } = render(<Slider min={0} max={100} labels="left" defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for slider with right label', () => {
    const { container } = render(<Slider min={0} max={100} labels="right" defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for disabled slider', () => {
    const { container } = render(<Slider disabled defaultValue={[50]} />);

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for slider with tooltip', () => {
    const { container } = render(<Slider defaultValue={[50]} showTooltipValue />);

    const thumb = screen.getByLabelText('Slider thumb');
    thumb.focus();

    expect(container.firstChild).toMatchSnapshot();
  });
});
