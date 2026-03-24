import { useMemo } from 'react';
import { IconButton } from 'src/components/button/IconButton';
import { IconArrowLeft, IconArrowRight } from 'src/icons';
import { cn } from 'src/lib/utils';

import { usePaginationContext } from './Pagination.context';
import { getPagesToDisplay } from './Pagination.logic';
import type { PaginationNumbersProps } from './Pagination.types';
import { PaginationNumbersItem } from './PaginationNumbersItem';

const PaginationNumbers = ({ className, ...props }: PaginationNumbersProps) => {
  const { localActivePage, pagesCount, maxVisiblePages, onChange } = usePaginationContext();

  const pagesToDisplay = useMemo(
    () => getPagesToDisplay(localActivePage, pagesCount, maxVisiblePages),
    [localActivePage, pagesCount, maxVisiblePages],
  );

  if (!pagesToDisplay?.length) {
    return null;
  }

  const buttonSizeClassName = 'size-14 p-0 flex-shrink-0';

  return (
    <div className={cn('ml-auto flex items-center gap-7', className)} {...props}>
      <IconButton
        aria-label="Go to previous page"
        preset="ghost"
        size="sm"
        variant="secondary"
        icon={IconArrowLeft}
        disabled={localActivePage <= 1}
        onClick={() => onChange(localActivePage - 1)}
        className={buttonSizeClassName}
      />
      <ul className="flex gap-5">
        {pagesToDisplay.map((page, index) => (
          <PaginationNumbersItem
            key={page}
            page={page}
            previousPage={pagesToDisplay[index - 1]}
            isActive={localActivePage === page}
            onChange={onChange}
            buttonSizeClassName={buttonSizeClassName}
          />
        ))}
      </ul>
      <IconButton
        aria-label="Go to next page"
        preset="ghost"
        size="sm"
        variant="secondary"
        icon={IconArrowRight}
        disabled={localActivePage >= pagesCount}
        onClick={() => onChange(localActivePage + 1)}
        className={buttonSizeClassName}
      />
    </div>
  );
};

export { PaginationNumbers };
