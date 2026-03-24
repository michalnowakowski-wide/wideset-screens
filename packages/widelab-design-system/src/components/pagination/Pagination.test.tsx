import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Pagination } from './Pagination';

describe('Pagination', () => {
  it('renders basic pagination with numbers type', () => {
    render(<Pagination pagesCount={5} />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to previous page')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to next page')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('renders overflow type pagination', () => {
    render(<Pagination pagesCount={5} type="overflow" />);

    expect(screen.getByRole('navigation')).toBeInTheDocument();
    expect(screen.getByText('Prev')).toBeInTheDocument();
    expect(screen.getByText('Next')).toBeInTheDocument();
    expect(screen.getByText('of 5')).toBeInTheDocument();
  });

  it('renders custom ofLabel in overflow type pagination', () => {
    render(<Pagination pagesCount={5} type="overflow" ofLabel="z" />);

    expect(screen.getByText('z 5')).toBeInTheDocument();
  });

  it('renders custom prevLabel and nextLabel in overflow type pagination', () => {
    render(<Pagination pagesCount={5} type="overflow" prevLabel="Wstecz" nextLabel="Dalej" />);

    expect(screen.getByText('Wstecz')).toBeInTheDocument();
    expect(screen.getByText('Dalej')).toBeInTheDocument();
  });

  it('shows rows per page section when rowsPerPageOptions is provided', () => {
    render(<Pagination pagesCount={3} rowsPerPageOptions={[5, 10, 20]} />);
    expect(screen.getByText('Rows per page')).toBeInTheDocument();
  });

  it('renders custom rowsPerPageLabel', () => {
    render(
      <Pagination pagesCount={3} rowsPerPageOptions={[5, 10, 20]} rowsPerPageLabel="Wiersze" />,
    );
    expect(screen.getByText('Wiersze')).toBeInTheDocument();
  });

  it('hides rows per page section when rowsPerPageOptions is false', () => {
    render(<Pagination pagesCount={3} rowsPerPageOptions={false} />);
    expect(screen.queryByText('Rows per page')).not.toBeInTheDocument();
  });

  it('calls onChangeActivePage when page is clicked', () => {
    const onChangeActivePage = vi.fn();
    render(<Pagination pagesCount={5} onChangeActivePage={onChangeActivePage} />);

    fireEvent.click(screen.getByText('3'));
    expect(onChangeActivePage).toHaveBeenCalledWith(3);
  });

  it('does not change local page in controlled mode until parent updates activePage', () => {
    const onChangeActivePage = vi.fn();
    render(<Pagination pagesCount={5} activePage={2} onChangeActivePage={onChangeActivePage} />);

    fireEvent.click(screen.getByRole('button', { name: '3' }));

    expect(onChangeActivePage).toHaveBeenCalledWith(3);
    expect(screen.getByRole('button', { name: '2' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('button', { name: '3' })).not.toHaveAttribute('aria-current');
  });

  it('disables previous button on first page', () => {
    render(<Pagination pagesCount={5} defaultActivePage={1} />);
    expect(screen.getByLabelText('Go to previous page')).toBeDisabled();
  });

  it('disables next button on last page', () => {
    render(<Pagination pagesCount={5} defaultActivePage={5} />);
    expect(screen.getByLabelText('Go to next page')).toBeDisabled();
  });

  it('renders ellipsis for large page counts', () => {
    render(<Pagination pagesCount={10} defaultActivePage={5} />);
    expect(screen.getAllByText('...').length).toBeGreaterThan(0);
  });

  it('shows all in-between pages in overflow dropdown', async () => {
    const user = userEvent.setup();
    render(<Pagination pagesCount={10} defaultActivePage={1} maxVisiblePages={5} />);

    await user.click(screen.getByLabelText('Select page between 5 and 9'));

    expect(await screen.findByText('5')).toBeInTheDocument();
    expect(screen.getByText('6')).toBeInTheDocument();
    expect(screen.getByText('7')).toBeInTheDocument();
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('9')).toBeInTheDocument();
  });

  it('renders composable API with numbers', () => {
    render(
      <Pagination pagesCount={10} activePage={5} rowsPerPageOptions={[5, 10, 20]}>
        <Pagination.RowsPerPage />
        <Pagination.Numbers />
      </Pagination>,
    );

    expect(screen.getByText('Rows per page')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to previous page')).toBeInTheDocument();
    expect(screen.getByLabelText('Go to next page')).toBeInTheDocument();
  });

  it('throws error when pagesCount is lower than 1', () => {
    expect(() => render(<Pagination pagesCount={0} />)).toThrow(
      'Pagination: `pagesCount` must be greater than or equal to 1.',
    );
  });
});

describe('Pagination Snapshots', () => {
  it('matches snapshot for numbers type', () => {
    const { container } = render(<Pagination pagesCount={10} defaultActivePage={4} />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for overflow type', () => {
    const { container } = render(
      <Pagination pagesCount={10} defaultActivePage={4} type="overflow" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with rows per page', () => {
    const { container } = render(
      <Pagination
        pagesCount={10}
        defaultActivePage={4}
        rowsPerPageOptions={[5, 10, 20]}
        defaultItemsPerPage={10}
      />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for composable API', () => {
    const { container } = render(
      <Pagination pagesCount={10} activePage={5} rowsPerPageOptions={[5, 10, 20]}>
        <Pagination.RowsPerPage />
        <Pagination.Numbers />
      </Pagination>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
