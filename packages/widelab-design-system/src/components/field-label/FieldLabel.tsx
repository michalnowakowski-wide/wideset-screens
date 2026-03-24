import { IconInfo } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Tooltip } from '../tooltip/Tooltip';
import { FieldLabelProps } from './FieldLabel.types';

export const FieldLabel = ({
  children,
  required,
  suffix,
  tooltip,
  aside,
  className,
  description,
  ...props
}: FieldLabelProps) => {
  const content = (
    <div className={cn('flex flex-wrap items-start gap-3', { 'w-fit': !aside })}>
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <label
          className={cn(
            'text-static-strong typography-label-strong-sm flex min-w-0 flex-wrap items-center gap-3',
            className,
          )}
          {...props}
        >
          <span className="min-w-0 break-words">{children}</span>
          {required && (
            <span className="text-semantic-negative typography-label-sm shrink-0">*</span>
          )}
          {suffix && (
            <span className="text-static-subtle typography-label-sm shrink-0">{suffix}</span>
          )}
        </label>
        {tooltip && (
          <Tooltip.Provider>
            <Tooltip>
              <Tooltip.Trigger asChild>
                <IconInfo
                  className="text-static-subtle focus-visible:wds-focus-visible h-9 w-9 shrink-0 rounded-full"
                  tabIndex={0}
                  aria-label="tooltip"
                />
              </Tooltip.Trigger>
              <Tooltip.Content>{tooltip}</Tooltip.Content>
            </Tooltip>
          </Tooltip.Provider>
        )}
      </div>
      {aside && (
        <div className="flex flex-shrink-0 items-center gap-2">
          {aside && <div className="text-static-text-subtle typography-label-sm">{aside}</div>}
        </div>
      )}
    </div>
  );

  return description ? (
    <div className={cn('flex flex-col gap-3', { 'w-fit': !aside })}>
      {content}
      {description && <div className="text-static-subtle typography-body-md">{description}</div>}
    </div>
  ) : (
    content
  );
};
