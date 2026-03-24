import { useMemo } from 'react';
import { Select } from 'src/components/select/Select';
import { cn } from 'src/lib/utils';

import { usePaginationContext } from './Pagination.context';
import type { PaginationRowsPerPageProps } from './Pagination.types';

const PaginationRowsPerPage = ({
  className,
  label,
  options,
  ...props
}: PaginationRowsPerPageProps) => {
  const { localItemsPerPage, rowsPerPageOptions, rowsPerPageLabel, onItemsPerPageChange } =
    usePaginationContext();

  const rowsPerPageSelectOptions = useMemo(
    () =>
      (options ?? rowsPerPageOptions).map((option) => ({
        label: `${option}`,
        value: `${option}`,
      })),
    [options, rowsPerPageOptions],
  );

  if (!(options ?? rowsPerPageOptions).length) return null;

  return (
    <div className={cn('flex items-center gap-7', className)} {...props}>
      <div className="text-static-text-base typography-label-sm whitespace-nowrap">
        {label ?? rowsPerPageLabel}
      </div>
      <Select
        className="w-21"
        options={rowsPerPageSelectOptions}
        value={localItemsPerPage.toString()}
        onValueChange={onItemsPerPageChange}
        size="sm"
      />
    </div>
  );
};

export { PaginationRowsPerPage };
