/* eslint-disable jsx-a11y/no-noninteractive-tabindex */
import { cva, VariantProps } from 'class-variance-authority';
import { createContext, useContext } from 'react';
import { cn } from 'src/lib/utils';

const tableVariants = cva(`group w-full table-auto border-separate border-spacing-0`, {
  variants: {
    striped: {
      true: 'is-striped',
    },
    separated: {
      true: 'is-separated',
    },
  },
  defaultVariants: {
    striped: false,
    separated: true,
  },
});

const rowVariants = cva(``, {
  variants: {
    striped: {
      true: 'bg-dynamic-background-secondary-opacity-empty-hover even:bg-white',
    },
    separated: {
      true: 'border-static-border-subtle border-b last:border-b-0',
    },
  },
  defaultVariants: {
    striped: false,
    separated: true,
  },
});

const headVariants = cva(``, {
  variants: {
    stickyHeader: {
      true: 'sticky top-0',
    },
  },
  defaultVariants: {
    stickyHeader: false,
  },
});

const cellVariants = cva(`typography-label-sm`, {
  variants: {
    density: {
      compact: 'px-3 py-2',
      spacious: 'px-3 py-3',
    },
    align: {
      left: 'text-left',
      center: 'text-center',
      right: 'text-right',
    },
    placement: {
      top: 'align-top',
      middle: 'align-middle',
      bottom: 'align-bottom',
    },
    flushMargin: {
      true: 'pl-0',
    },
    stickyHeader: {
      true: 'border-static-border-subtle sticky top-0 z-10 border-b bg-white',
    },
    stickyColumn: {
      true: 'first-of-type:sticky first-of-type:left-0 first-of-type:z-10 first-of-type:border-r first-of-type:bg-white first-of-type:shadow-[5px_0_10px_0_rgba(0,0,0,0.05)]',
    },
    separated: {
      true: 'border-static-border-subtle border-b',
    },
    size: {
      sm: 'text-sm',
      lg: 'text-lg',
    },
  },
  defaultVariants: {
    density: 'spacious',
    align: 'left',
    flushMargin: false,
    separated: true,
  },
});

type TableColumnStyles = {
  width?: number | string;
  maxWidth?: number | string;
  minWidth?: number | string;
};

type TableContextType = VariantProps<typeof tableVariants> &
  VariantProps<typeof cellVariants> & {
    stickyHeader?: boolean;
    stickyColumn?: boolean;
  };

const TableContext = createContext<TableContextType>({});

type TableProps = React.HTMLAttributes<HTMLTableElement> &
  VariantProps<typeof tableVariants> &
  VariantProps<typeof cellVariants> & {
    stickyHeader?: boolean;
    stickyColumn?: boolean;
  };

const Table = ({
  children,
  className,
  size,
  density,
  separated,
  striped,
  flushMargin,
  placement,
  align,
  stickyHeader,
  stickyColumn,
  ...props
}: TableProps) => {
  return (
    <TableContext.Provider
      value={{
        align,
        density,
        flushMargin,
        size,
        separated,
        striped,
        placement,
        stickyHeader,
        stickyColumn,
      }}
    >
      <table
        {...props}
        className={cn(tableVariants({ separated, striped }), className)}
        tabIndex={stickyColumn || stickyHeader ? 0 : -1}
      >
        {children}
      </table>
    </TableContext.Provider>
  );
};

type RowProps = React.HTMLAttributes<HTMLTableRowElement> &
  VariantProps<typeof rowVariants> & {
    density?: 'compact' | 'spacious';
  };

const Row = ({ children, className, separated, striped, density, ...props }: RowProps) => {
  const {
    separated: contextSeparated,
    striped: contextStriped,
    density: contextDensity,
    ...restOfContext
  } = useContext(TableContext);

  const rowContextValue = {
    ...restOfContext,
    separated: separated ?? contextSeparated,
    striped: striped ?? contextStriped,
    density: density ?? contextDensity,
  };

  return (
    <TableContext.Provider value={rowContextValue}>
      <tr
        {...props}
        className={cn(
          rowVariants({
            separated: separated || contextSeparated,
            striped: striped || contextStriped,
          }),
          className,
        )}
      >
        {children}
      </tr>
    </TableContext.Provider>
  );
};

type CellProps = React.HTMLAttributes<HTMLTableCellElement> &
  VariantProps<typeof cellVariants> &
  TableColumnStyles;

const Cell = ({
  children,
  className,
  align,
  flushMargin,
  density,
  placement,
  width,
  maxWidth,
  minWidth,
  ...props
}: CellProps) => {
  const {
    align: contextAlign,
    flushMargin: contextFlushMargin,
    density: contextDensity,
    placement: contextPlacement,
    stickyColumn: contextStickyColumn,
    separated: contextSeparated,
  } = useContext(TableContext);

  const styles = {
    width: typeof width === 'number' ? `${width}px` : width,
    maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
    minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
  };

  return (
    <td
      {...props}
      className={cn(
        cellVariants({
          align: align || contextAlign,
          flushMargin: flushMargin || contextFlushMargin,
          density: density || contextDensity,
          placement: placement || contextPlacement,
          stickyColumn: contextStickyColumn,
          separated: contextSeparated,
        }),
        className,
      )}
      style={{ ...props.style, ...styles }}
    >
      {children}
    </td>
  );
};

type HeaderProps = React.HTMLAttributes<HTMLTableCellElement> &
  VariantProps<typeof cellVariants> &
  TableColumnStyles;

const Header = ({
  children,
  className,
  align,
  flushMargin,
  density,
  width,
  maxWidth,
  minWidth,
  ...props
}: HeaderProps) => {
  const {
    align: contextAlign,
    flushMargin: contextFlushMargin,
    density: contextDensity,
    stickyHeader: contextStickyHeader,
    stickyColumn: contextStickyColumn,
  } = useContext(TableContext);

  const styles = {
    width: typeof width === 'number' ? `${width}px` : width,
    maxWidth: typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
    minWidth: typeof minWidth === 'number' ? `${minWidth}px` : minWidth,
  };

  return (
    <th
      {...props}
      className={cn(
        'border-static-border-subtle typography-label-strong-sm border-b-2',
        cellVariants({
          align: align || contextAlign,
          flushMargin: flushMargin || contextFlushMargin,
          density: density || contextDensity,
          stickyHeader: contextStickyHeader,
          stickyColumn: contextStickyColumn,
        }),
        className,
      )}
      style={{ ...props.style, ...styles }}
    >
      {children}
    </th>
  );
};

type HeadProps = React.HTMLAttributes<HTMLTableSectionElement> & VariantProps<typeof headVariants>;

const Head = ({ children, className, stickyHeader, ...props }: HeadProps) => {
  const { stickyHeader: contextStickyHeader } = useContext(TableContext);

  return (
    <thead
      {...props}
      className={cn(
        'border-static-border-subtle typography-label-strong-sm border-b-2',
        headVariants({
          stickyHeader: stickyHeader || contextStickyHeader,
        }),
        className,
      )}
    >
      {children}
    </thead>
  );
};

type BodyProps = React.HTMLAttributes<HTMLTableSectionElement>;

const Body = ({ children, className, ...props }: BodyProps) => {
  return (
    <tbody {...props} className={cn(className)}>
      {children}
    </tbody>
  );
};

Table.Cell = Cell;
Table.Row = Row;
Table.Header = Header;
Table.Head = Head;
Table.Body = Body;

export { Table };
