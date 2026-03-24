import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ScrollArea } from './ScrollArea';

describe('ScrollArea', () => {
  describe('Basic rendering', () => {
    it('should render with children', () => {
      render(
        <ScrollArea>
          <div>Test content</div>
        </ScrollArea>,
      );
      expect(screen.getByText('Test content')).toBeInTheDocument();
    });

    it('should add custom className to the scroll area', () => {
      render(
        <ScrollArea className="custom-class" data-testid="scroll-area">
          <span>Test content</span>
        </ScrollArea>,
      );
      const root = screen.getByTestId('scroll-area');
      expect(root).toHaveClass('custom-class');
      expect(root).toHaveClass('overflow-hidden');
    });
  });

  describe('HTML attributes', () => {
    it('should forward HTML and data attributes', () => {
      render(
        <ScrollArea
          data-testid="scroll-area"
          id="scroll-area"
          aria-label="Scrollable content"
          title="Scroll area"
        >
          <span>Test content</span>
        </ScrollArea>,
      );

      const areaRoot = screen.getByTestId('scroll-area');

      expect(areaRoot).toHaveAttribute('data-testid', 'scroll-area');
      expect(areaRoot).toHaveAttribute('id', 'scroll-area');
      expect(areaRoot).toHaveAttribute('aria-label', 'Scrollable content');
      expect(areaRoot).toHaveAttribute('title', 'Scroll area');
    });
  });
});
