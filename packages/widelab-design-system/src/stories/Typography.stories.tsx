import type { Meta } from '@storybook/react';

const meta: Meta = {
  title: 'Typography',
  tags: ['autodocs'],
};

export default meta;

const allTypographyVariants = {
  Headings: ['typography-heading-lg', 'typography-heading-md', 'typography-heading-sm'],
  Titles: [
    'typography-title-lg',
    'typography-title-md',
    'typography-title-sm',
    'typography-title-xs',
  ],
  Labels: [
    'typography-label-lg',
    'typography-label-md',
    'typography-label-sm',
    'typography-label-strong-lg',
    'typography-label-strong-md',
    'typography-label-strong-sm',
  ],
  Body: [
    'typography-body-lg',
    'typography-body-md',
    'typography-body-sm',
    'typography-body-strong-lg',
    'typography-body-strong-md',
    'typography-body-strong-sm',
  ],
  Number: [
    'typography-number-lg',
    'typography-number-md',
    'typography-number-sm',
    'typography-number-xs',
    'typography-number-strong-lg',
    'typography-number-strong-md',
    'typography-number-strong-sm',
    'typography-number-strong-xs',
  ],
  Caption: [
    'typography-caption-md',
    'typography-caption-sm',
    'typography-caption-strong-md',
    'typography-caption-strong-sm',
  ],
};

export const Desktop = () => (
  <div className="flex flex-col gap-16 p-8">
    {Object.entries(allTypographyVariants).map(([key, value]) => (
      <div key={key} className="flex flex-col gap-6">
        <h2 className="typography-title-sm text-static-text-base">{key}</h2>
        <div className="border-static-stroke-base bg-static-fill-container overflow-hidden rounded-lg border shadow-sm">
          <div className="flex flex-col gap-16 px-6 py-8">
            {value.map((variant, index) => (
              <div key={index} className="flex flex-col gap-2">
                <div className="typography-caption-md text-static-text-subtle mb-1 font-mono">
                  {variant}
                </div>
                <div className={variant}>The quick brown fox jumps over the lazy dog</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ))}
  </div>
);
