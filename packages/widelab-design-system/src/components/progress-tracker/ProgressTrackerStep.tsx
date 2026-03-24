import * as React from 'react';
import { cn } from 'src/lib/utils';

import { Tooltip } from '../tooltip/Tooltip';
import { useProgressTrackerContext } from './ProgressTracker.context';
import { ProgressTrackerStepProps } from './ProgressTracker.types';
import { progressTrackerStepVariants } from './ProgressTracker.variants';

const ProgressTrackerStep = React.forwardRef<
  HTMLDivElement | HTMLButtonElement,
  ProgressTrackerStepProps
>(({ className, status, tooltip, stepIndex = 0, ...props }, ref) => {
  const { activeStep, interactive, onStepClick } = useProgressTrackerContext();

  // If status is explicitly provided, use it (override)
  // Otherwise, determine status based on activeStep
  const computedStatus =
    status ??
    (stepIndex < activeStep ? 'completed' : stepIndex === activeStep ? 'active' : 'incompleted');

  const stepBaseClassName = cn(
    progressTrackerStepVariants({ status: computedStatus, interactive }),
    className,
  );

  const stepElement = interactive ? (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      onClick={() => {
        onStepClick?.(stepIndex);
      }}
      className={stepBaseClassName}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    />
  ) : (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      className={stepBaseClassName}
      {...(props as React.HTMLAttributes<HTMLDivElement>)}
    />
  );

  if (tooltip) {
    return (
      <Tooltip>
        <Tooltip.Trigger asChild>{stepElement}</Tooltip.Trigger>
        <Tooltip.Content side="bottom" {...tooltip} />
      </Tooltip>
    );
  }

  return stepElement;
});

ProgressTrackerStep.displayName = 'ProgressTracker.Step';

export { ProgressTrackerStep };
