import { useMemo } from 'react';
import { Button } from 'src/components/button/Button';
import { Select } from 'src/components/select/Select';
import { IconArrowLeft, IconArrowRight } from 'src/icons';
import { cn } from 'src/lib/utils';

import { usePaginationContext } from './Pagination.context';
import type { PaginationOverflowProps } from './Pagination.types';

const PaginationOverflow = ({
  className,
  prevLabel,
  nextLabel,
  ofLabel,
  ...props
}: PaginationOverflowProps) => {
  const {
    localActivePage,
    pagesCount,
    onChange,
    prevLabel: contextPrevLabel,
    nextLabel: contextNextLabel,
    ofLabel: contextOfLabel,
  } = usePaginationContext();

  const pageSelectOptions = useMemo(
    () =>
      Array.from({ length: pagesCount }).map((_, index) => ({
        label: `${index + 1}`,
        value: `${index + 1}`,
      })),
    [pagesCount],
  );

  return (
    <div className={cn('ml-auto flex items-center gap-9', className)} {...props}>
      <Button
        aria-label="Go to previous page"
        preset="ghost"
        size="sm"
        variant="secondary"
        disabled={localActivePage <= 1}
        onClick={() => onChange(localActivePage - 1)}
      >
        <Button.Icon Icon={IconArrowLeft} />
        {prevLabel ?? contextPrevLabel}
      </Button>

      <div className="flex items-center gap-7">
        <Select
          className="w-21"
          options={pageSelectOptions}
          value={localActivePage.toString()}
          onValueChange={(value) => {
            onChange(+value);
          }}
          size="sm"
        />
        <span className="text-static-text-base typography-label-sm whitespace-nowrap">
          {ofLabel ?? contextOfLabel} {pagesCount}
        </span>
      </div>

      <Button
        aria-label="Go to next page"
        preset="ghost"
        size="sm"
        variant="secondary"
        disabled={localActivePage >= pagesCount}
        onClick={() => onChange(localActivePage + 1)}
      >
        {nextLabel ?? contextNextLabel}
        <Button.Icon Icon={IconArrowRight} />
      </Button>
    </div>
  );
};

export { PaginationOverflow };
