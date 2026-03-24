import { IconClose } from 'src/icons';
import { cn } from 'src/lib/utils';

import { Tag } from '../tag/Tag';
import type { MultiSelectValueProps } from './MultiSelect.types';

export const MultiSelectValue = ({
  hasValue,
  placeholder,
  areTagsVisible,
  selectedOptions,
  size,
  hasClearButton,
  multiValuesLabel,
  onRemoveValue,
}: MultiSelectValueProps) => {
  if (!hasValue) {
    return <span className="text-static-subtle truncate">{placeholder}</span>;
  }

  if (areTagsVisible) {
    return (
      <div
        className={cn(
          'flex min-w-0 flex-1 items-center overflow-hidden',
          size === 'lg' ? 'gap-1.5' : 'gap-3',
        )}
      >
        {selectedOptions.map((option) => (
          <Tag key={option.value} size={size} color="secondary" preset="filled">
            {option.label}
            <Tag.IconButton
              onPointerDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
              onMouseDown={(event) => {
                event.preventDefault();
                event.stopPropagation();
              }}
              onClick={() => {
                onRemoveValue(option.value);
              }}
              Icon={IconClose}
              tabIndex={-1}
              aria-label={`Remove ${option.label}`}
            />
          </Tag>
        ))}
      </div>
    );
  }

  return (
    <span className={cn('truncate', hasClearButton && 'pr-11')}>
      {`${selectedOptions.length} ${multiValuesLabel ?? 'values selected'}`}
    </span>
  );
};
