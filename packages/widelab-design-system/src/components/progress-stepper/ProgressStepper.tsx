import { forwardRef, useCallback } from 'react';
import { cn } from 'src/lib/utils';

import {
  ProgressStepperIconProps,
  ProgressStepperProps,
  ProgressStepperWithSubComponents,
} from './ProgressStepper.types';
import { progressStepperVariants } from './ProgressStepper.variants';
import { ProgressStepperIcon } from './ProgressStepperIcon';
import { ProgressStepperStep } from './ProgressStepperStep';

const ProgressStepper = forwardRef<HTMLOListElement, ProgressStepperProps>(
  (
    {
      className,
      steps,
      activeStep = 1,
      errorSteps,
      orientation = 'horizontal',
      onStepChange,
      allStepsClickable,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const getStepStatus = useCallback(
      (current: number): ProgressStepperIconProps['status'] => {
        if (errorSteps?.includes(current)) return 'error';
        if (current < activeStep) return 'completed';
        if (current === activeStep) return 'active';
        return 'incompleted';
      },
      [activeStep, errorSteps],
    );

    const renderedSteps =
      steps !== undefined
        ? steps.map((step, index) => (
            <ProgressStepperStep
              key={step.title}
              step={index + 1}
              status={getStepStatus(index + 1)}
              withLine={index + 1 !== steps.length}
              orientation={orientation}
              disabled={disabled || (!allStepsClickable && index + 1 > activeStep)}
              onClick={(stepIndex: number) => onStepChange?.(stepIndex)}
              {...step}
            />
          ))
        : children;

    return (
      <ol ref={ref} className={cn(progressStepperVariants({ orientation }), className)} {...props}>
        {renderedSteps}
      </ol>
    );
  },
) as ProgressStepperWithSubComponents;

ProgressStepper.displayName = 'ProgressStepper';

ProgressStepper.Step = ProgressStepperStep;
ProgressStepper.Icon = ProgressStepperIcon;

export { ProgressStepper };
