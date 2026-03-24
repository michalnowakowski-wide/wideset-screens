import { render, screen } from '@testing-library/react';
import { IconThumbnail } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { Thumbnail } from './Thumbnail';

describe('Thumbnail', () => {
  describe('Basic rendering', () => {
    it('should render thumbnail with children', () => {
      render(
        <Thumbnail>
          <div>Content</div>
        </Thumbnail>,
      );
      const thumbnail = screen.getByText('Content');
      expect(thumbnail).toBeInTheDocument();
    });

    it('should apply custom className', () => {
      const { container } = render(
        <Thumbnail className="custom-class">
          <div>Content</div>
        </Thumbnail>,
      );
      const thumbnail = container.firstChild as HTMLElement;
      expect(thumbnail).toHaveClass('custom-class');
    });
  });

  describe('Thumbnail.Icon', () => {
    it('should render Icon', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Icon Icon={IconThumbnail} />
        </Thumbnail>,
      );
      const svg = container.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });

    it('should apply custom className to icon', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Icon Icon={IconThumbnail} className="custom-icon-class" />
        </Thumbnail>,
      );
      const iconContainer = container.querySelector('.custom-icon-class');
      expect(iconContainer).toBeInTheDocument();
    });
  });

  describe('Thumbnail.Image', () => {
    it('should render image with src and alt', () => {
      render(
        <Thumbnail>
          <Thumbnail.Image src="https://example.com/image.jpg" alt="Test image" />
        </Thumbnail>,
      );
      const image = screen.getByAltText('Test image');
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', 'https://example.com/image.jpg');
    });

    it('should apply custom className to image', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Image
            src="https://example.com/image.jpg"
            alt="Test image"
            className="custom-image-class"
          />
        </Thumbnail>,
      );
      const image = container.querySelector('img');
      expect(image).toHaveClass('custom-image-class');
    });
  });
});

// Snapshot Tests
describe('Thumbnail Snapshots', () => {
  const sizes: Array<'xs' | 'sm' | 'md' | 'lg' | 'xl'> = ['xs', 'sm', 'md', 'lg', 'xl'];

  describe('Size variants', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for size ${size}`, () => {
        const { container } = render(
          <Thumbnail size={size}>
            <Thumbnail.Icon Icon={IconThumbnail} />
          </Thumbnail>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('With Icon', () => {
    it('matches snapshot with default icon', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Icon Icon={IconThumbnail} />
        </Thumbnail>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with custom icon', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Icon Icon={IconThumbnail} />
        </Thumbnail>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  describe('With Image', () => {
    it('matches snapshot with image', () => {
      const { container } = render(
        <Thumbnail>
          <Thumbnail.Image src="https://example.com/image.jpg" alt="Test image" />
        </Thumbnail>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with image at different sizes', () => {
      sizes.forEach((size) => {
        const { container } = render(
          <Thumbnail size={size}>
            <Thumbnail.Image src="https://example.com/image.jpg" alt={`Thumbnail ${size}`} />
          </Thumbnail>,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  it('matches snapshot with custom className', () => {
    const { container } = render(
      <Thumbnail className="custom-thumbnail-class">
        <Thumbnail.Icon Icon={IconThumbnail} />
      </Thumbnail>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
