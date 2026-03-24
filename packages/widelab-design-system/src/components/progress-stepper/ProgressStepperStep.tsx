import { forwardRef } from 'react';
import { cn } from 'src/lib/utils';

import { ProgressStepperStepProps } from './ProgressStepper.types';
import { progressStepperStepVariants } from './ProgressStepper.variants';
import { ProgressStepperIcon } from './ProgressStepperIcon';

const ProgressStepperStep = forwardRef<HTMLLIElement, ProgressStepperStepProps>(
  (
    { title, caption, withLine, orientation, className, step, status, disabled, onClick, ...props },
    ref,
  ) => {
    const isStepInteractive = orientation === 'vertical';
    const isIconInteractive = orientation === 'horizontal';

    const icon = (
      <ProgressStepperIcon
        step={step}
        status={status}
        disabled={disabled}
        orientation={orientation}
        interactive={isIconInteractive}
        title={title}
        onClick={onClick}
      />
    );

    const content = (
      <>
        <div className="flex-none shrink-0">{icon}</div>
        <div className="flex flex-col items-start">
          <span
            className={cn(
              'typography-label-strong-sm',
              disabled ? 'text-static-subtle' : 'text-static-strong',
            )}
          >
            {title}
          </span>

          {caption && (
            <span
              className={cn(
                'typography-body-sm',
                disabled ? 'text-static-inverse-subtle' : 'text-static-subtle',
              )}
            >
              {caption}
            </span>
          )}
        </div>
      </>
    );

    const stepClasses = cn(
      progressStepperStepVariants({
        status,
        disabled,
        withLine,
        orientation,
      }),
      'group flex items-center',
      className,
    );
    const stepContentClass = 'flex shrink-0 items-center gap-7';

    return isStepInteractive ? (
      <li ref={ref} {...props}>
        <button
          className={stepClasses}
          onClick={() => onClick?.(step)}
          type="button"
          disabled={disabled ?? undefined}
        >
          <div className={cn(stepContentClass, orientation === 'vertical' && 'px-7 py-5')}>
            {content}
          </div>
        </button>
      </li>
    ) : (
      <li ref={ref} className={stepClasses} {...props}>
        <div className={stepContentClass}>{content}</div>

        {orientation === 'horizontal' && withLine && (
          <div className="bg-static-border-base h-px min-w-[1rem] flex-1 grow" role="none" />
        )}
      </li>
    );
  },
);

ProgressStepperStep.displayName = 'ProgressStepper.Step';

export { ProgressStepperStep };
