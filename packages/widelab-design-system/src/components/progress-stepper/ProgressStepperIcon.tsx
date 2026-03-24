import { forwardRef } from 'react';
import { IconCheck, IconError } from 'src/icons';
import { cn } from 'src/lib/utils';

import { ProgressStepperIconProps } from './ProgressStepper.types';
import {
  progressStepperIconContentVariants,
  progressStepperIconVariants,
} from './ProgressStepper.variants';

const ProgressStepperIcon = forwardRef<
  HTMLButtonElement | HTMLDivElement,
  ProgressStepperIconProps
>(({ step, orientation, status, disabled, interactive, onClick, className, ...props }, ref) => {
  const getContent = () => {
    if (status === 'completed')
      return <IconCheck className={progressStepperIconContentVariants({ orientation, status })} />;
    if (status === 'error')
      return <IconError className={progressStepperIconContentVariants({ orientation, status })} />;
    if (orientation === 'horizontal') return step;
    if (status === 'active')
      return <div className="bg-dynamic-background-primary-default size-5 rounded-full" />;
    // Vertical/incompleted: render empty circle
    return null;
  };

  if (interactive) {
    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cn(progressStepperIconVariants({ status, disabled, orientation }), className)}
        onClick={() => onClick?.(step)}
        type="button"
        disabled={!!disabled}
        {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {getContent()}
      </button>
    );
  }

  return (
    <div
      ref={ref as React.Ref<HTMLDivElement>}
      className={cn(progressStepperIconVariants({ status, disabled, orientation }), className)}
      {...(props as React.HTMLAttributes<HTMLDivElement>)}
    >
      {getContent()}
    </div>
  );
});

ProgressStepperIcon.displayName = 'ProgressStepper.Icon';

export { ProgressStepperIcon };
