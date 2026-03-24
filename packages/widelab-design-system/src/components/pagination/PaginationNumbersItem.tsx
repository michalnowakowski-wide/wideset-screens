import { Button } from 'src/components/button/Button';
import { Select } from 'src/components/select/Select';
import { cn } from 'src/lib/utils';

import { buttonVariants } from '../button/Button.variants';

type PaginationNumbersItemProps = {
  page: number;
  previousPage?: number;
  isActive: boolean;
  onChange: (value: number) => void;
  buttonSizeClassName: string;
};

const PaginationNumbersItem = ({
  page,
  previousPage,
  isActive,
  onChange,
  buttonSizeClassName,
}: PaginationNumbersItemProps) => {
  const previousOrCurrentPage = previousPage ?? page;
  const gap = page - previousOrCurrentPage;
  const inBetweenPageOptions =
    gap > 1
      ? Array.from({ length: gap - 1 }, (_, index) => {
          const value = previousOrCurrentPage + index + 1;

          return {
            label: `${value}`,
            value: `${value}`,
          };
        })
      : [];

  return (
    <li className="flex gap-5">
      {inBetweenPageOptions.length > 0 && (
        <Select
          aria-label={`Select page between ${previousOrCurrentPage + 1} and ${page - 1}`}
          className={cn(
            buttonVariants({ preset: 'ghost', size: 'sm', variant: 'secondary' }),
            buttonSizeClassName,
            'flex items-center justify-center border-0 shadow-none',
          )}
          options={inBetweenPageOptions}
          placeholder="..."
          hideArrow
          size="sm"
          onValueChange={(value) => onChange(Number(value))}
        />
      )}
      <Button
        aria-current={isActive ? 'page' : undefined}
        preset={isActive ? 'filled' : 'ghost'}
        size="sm"
        variant="secondary"
        onClick={() => onChange(page)}
        className={buttonSizeClassName}
      >
        {page}
      </Button>
    </li>
  );
};

export { PaginationNumbersItem };
