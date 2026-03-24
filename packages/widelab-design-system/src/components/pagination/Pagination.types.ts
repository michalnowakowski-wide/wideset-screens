import { ComponentProps, ComponentType } from 'react';

export type PaginationType = 'numbers' | 'overflow';

export type PaginationProps = ComponentProps<'nav'> & {
  activePage?: number;
  defaultActivePage?: number;
  pagesCount?: number;
  onChangeActivePage?: (page: number) => void;
  itemsPerPage?: number;
  defaultItemsPerPage?: number;
  onChangeItemsPerPage?: (itemsPerPage: number) => void;
  rowsPerPageLabel?: string;
  prevLabel?: string;
  nextLabel?: string;
  ofLabel?: string;
  maxVisiblePages?: number;
  type?: PaginationType;
  rowsPerPageOptions?: number[] | false;
};

export type PaginationRowsPerPageProps = ComponentProps<'div'> & {
  label?: string;
  options?: number[];
};

export type PaginationNumbersProps = ComponentProps<'div'>;

export type PaginationOverflowProps = ComponentProps<'div'> & {
  prevLabel?: string;
  nextLabel?: string;
  ofLabel?: string;
};

export type PaginationContextValue = {
  localActivePage: number;
  pagesCount: number;
  localItemsPerPage: number;
  rowsPerPageLabel: string;
  prevLabel: string;
  nextLabel: string;
  ofLabel: string;
  maxVisiblePages: number;
  rowsPerPageOptions: number[];
  onChange: (value: number) => void;
  onItemsPerPageChange: (value: string) => void;
};

export type PaginationWithSubComponents = ComponentType<PaginationProps> & {
  RowsPerPage: ComponentType<PaginationRowsPerPageProps>;
  Numbers: ComponentType<PaginationNumbersProps>;
  Overflow: ComponentType<PaginationOverflowProps>;
};
