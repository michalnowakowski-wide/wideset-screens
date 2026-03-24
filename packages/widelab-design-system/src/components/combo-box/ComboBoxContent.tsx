import React from 'react';
import { cn } from 'src/lib/utils';

import { Popup } from '../popup/Popup';
import { selectContentVariants } from '../select/Select.variants';
import { useComboBoxContext } from './ComboBox.context';
import { ComboBoxContentProps } from './ComboBox.types';

const ComboBoxContent = React.forwardRef<HTMLDivElement, ComboBoxContentProps>(
  ({ children, className, ...props }, ref) => {
    const { contentId, filteredOptions } = useComboBoxContext();

    return filteredOptions.length > 0 ? (
      <Popup.Container
        ref={ref}
        portalContainer={document?.body}
        className={cn(
          selectContentVariants({ position: 'popper' }),
          'max-h-[var(--radix-popover-content-available-height)] w-[var(--radix-popover-trigger-width)] min-w-[var(--radix-popover-trigger-width)]',
          className,
        )}
        onOpenAutoFocus={(e) => e.preventDefault()}
        onCloseAutoFocus={(e) => e.preventDefault()}
        {...props}
      >
        <ul id={contentId} role="listbox" className="max-h-72 overflow-y-auto p-3">
          {typeof children === 'function'
            ? filteredOptions.map((option) => (
                <React.Fragment key={option.value}>{children(option)}</React.Fragment>
              ))
            : children}
        </ul>
      </Popup.Container>
    ) : null;
  },
);

ComboBoxContent.displayName = 'ComboBox.Content';

export { ComboBoxContent };
