import * as ProgressPrimitive from '@radix-ui/react-progress';
import * as React from 'react';
import { IconCheckCircle, IconError } from 'src/icons';
import { cn } from 'src/lib/utils';

import { FieldLabel } from '../field-label/FieldLabel';
import { HelperText } from '../helper-text/HelperText';
import { ProgressBarProps } from './ProgressBar.types';
import {
  progressBarCircleIconVariants,
  progressBarIndicatorVariants,
} from './ProgressBar.variants';

const ProgressBar = React.forwardRef<
  React.ComponentRef<typeof ProgressPrimitive.Root>,
  ProgressBarProps
>(
  (
    {
      className,
      value,
      label,
      description,
      fixedWidth,
      variant = 'default',
      type = 'bar',
      ...props
    },
    ref,
  ) => {
    const progressValue =
      typeof value === 'number' && !Number.isNaN(value) ? Math.min(Math.max(value, 0), 100) : 0;

    if (Number.isNaN(value)) {
      // eslint-disable-next-line no-console
      console.warn('ProgressBar received NaN for `value` prop.');
    }

    if (type === 'circle') {
      const size = 20;
      const strokeWidth = 2.5;
      const radius = size / 2 - strokeWidth / 2;
      const circumference = 2 * Math.PI * radius;
      const fraction = progressValue / 100;
      const dashArray = circumference;
      const offset = circumference * (1 - fraction);
      const icons: Record<typeof variant, React.ReactNode> = {
        default: (
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              className="fill-none stroke-gray-200"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              className="stroke-dynamic-primary-default fill-none transition-[stroke-dashoffset] ease-linear"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={dashArray}
              strokeDashoffset={offset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          </svg>
        ),
        success: (
          <IconCheckCircle className={progressBarCircleIconVariants({ variant: 'success' })} />
        ),
        error: <IconError className={progressBarCircleIconVariants({ variant: 'error' })} />,
      };

      return (
        <div
          className={cn('inline-flex items-center gap-5', className)}
          role="progressbar"
          aria-valuenow={progressValue}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className={fixedWidth ? 'w-14' : undefined}>
            <HelperText>{`${progressValue}%`}</HelperText>
          </div>

          {icons[variant]}
        </div>
      );
    }

    return (
      <div className="flex w-full flex-col gap-5">
        {label && (
          <div className="flex items-center justify-between gap-3">
            <FieldLabel>{label}</FieldLabel>
            <HelperText>{`${progressValue}%`}</HelperText>
          </div>
        )}

        <ProgressPrimitive.Root
          ref={ref}
          className={cn(
            'bg-dynamic-border-secondary-default relative h-3 w-full overflow-hidden rounded-full',
            Boolean(description) && 'mb-1',
            className,
          )}
          aria-label={`${progressValue}%-progress`}
          {...props}
        >
          <ProgressPrimitive.Indicator
            className={progressBarIndicatorVariants({ variant })}
            style={{ transform: `translateX(-${100 - (progressValue || 0)}%)` }}
          />
        </ProgressPrimitive.Root>

        {description && (
          <HelperText state={variant} showIcon={variant === 'success' || variant === 'error'}>
            {description}
          </HelperText>
        )}
      </div>
    );
  },
);
ProgressBar.displayName = ProgressPrimitive.Root.displayName;

export { ProgressBar };
