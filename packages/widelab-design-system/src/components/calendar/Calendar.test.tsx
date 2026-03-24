import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Calendar } from './Calendar';

describe('Calendar', () => {
  it('should render days view by default', () => {
    render(<Calendar mode="single" />);

    expect(screen.getByRole('grid')).toBeInTheDocument();
  });

  it('should render with footer text', () => {
    render(<Calendar mode="single" footer="Pick a date" />);

    expect(screen.getByText('Pick a date')).toBeInTheDocument();
  });

  it('should render with custom footer element', () => {
    render(<Calendar mode="single" footer={<span data-testid="custom-footer">Custom</span>} />);

    expect(screen.getByTestId('custom-footer')).toBeInTheDocument();
  });

  it('should open month picker when month trigger is clicked', async () => {
    const user = userEvent.setup();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    await user.click(screen.getByLabelText('Select month'));

    expect(screen.getByRole('listbox', { name: 'Month selection' })).toBeInTheDocument();
    expect(screen.getByText('Select month')).toBeInTheDocument();

    const monthOptions = screen.getAllByRole('option');
    expect(monthOptions).toHaveLength(12);
  });

  it('should call onMonthSelect when a month is clicked', async () => {
    const user = userEvent.setup();
    const onMonthSelect = vi.fn();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} onMonthSelect={onMonthSelect} />);

    await user.click(screen.getByLabelText('Select month'));
    await user.click(screen.getByText('Mar'));

    expect(onMonthSelect).toHaveBeenCalledWith(2);
  });

  it('should close month picker after selection', async () => {
    const user = userEvent.setup();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    await user.click(screen.getByLabelText('Select month'));
    await user.click(screen.getByText('Mar'));

    expect(screen.queryByRole('listbox', { name: 'Month selection' })).not.toBeInTheDocument();
  });

  it('should open year picker when year trigger is clicked', async () => {
    const user = userEvent.setup();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    await user.click(screen.getByLabelText('Select year'));

    expect(screen.getByRole('listbox', { name: 'Year selection' })).toBeInTheDocument();
    expect(screen.getByText('Select year')).toBeInTheDocument();
  });

  it('should call onYearSelect when a year is clicked', async () => {
    const user = userEvent.setup();
    const onYearSelect = vi.fn();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} onYearSelect={onYearSelect} />);

    await user.click(screen.getByLabelText('Select year'));

    const yearButtons = screen
      .getAllByRole('option')
      .filter((btn) => /^\d{4}$/.test(btn.textContent ?? ''));
    await user.click(yearButtons[0]);

    expect(onYearSelect).toHaveBeenCalledTimes(1);
  });

  it('should navigate year pages in year picker', async () => {
    const user = userEvent.setup();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    await user.click(screen.getByLabelText('Select year'));

    const yearsBefore = screen
      .getAllByRole('option')
      .filter((btn) => /^\d{4}$/.test(btn.textContent ?? ''))
      .map((btn) => btn.textContent);

    await user.click(screen.getByTestId('next-year-button'));

    const yearsAfter = screen
      .getAllByRole('option')
      .filter((btn) => /^\d{4}$/.test(btn.textContent ?? ''))
      .map((btn) => btn.textContent);

    expect(yearsAfter).not.toEqual(yearsBefore);
  });

  it('should switch from month picker to year picker', async () => {
    const user = userEvent.setup();

    render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    await user.click(screen.getByLabelText('Select month'));
    expect(screen.getByRole('listbox', { name: 'Month selection' })).toBeInTheDocument();

    await user.click(screen.getByLabelText('Select year'));
    expect(screen.queryByRole('listbox', { name: 'Month selection' })).not.toBeInTheDocument();
    expect(screen.getByRole('listbox', { name: 'Year selection' })).toBeInTheDocument();
  });

  it('should allow to pass additional props', () => {
    render(<Calendar mode="single" className="custom-class" data-testid="calendar" />);

    expect(screen.getByTestId('calendar')).toHaveClass('custom-class');
  });

  it('should match snapshot for days view', () => {
    const { container } = render(<Calendar mode="single" month={new Date(2025, 0, 1)} />);

    expect(container).toMatchSnapshot();
  });

  it('should match snapshot for range mode', () => {
    const { container } = render(
      <Calendar
        mode="range"
        month={new Date(2025, 0, 1)}
        selected={{ from: new Date(2025, 0, 10), to: new Date(2025, 0, 15) }}
      />,
    );

    expect(container).toMatchSnapshot();
  });

  it('should match snapshot with footer', () => {
    const { container } = render(
      <Calendar mode="single" month={new Date(2025, 0, 1)} footer="Select a date" />,
    );

    expect(container).toMatchSnapshot();
  });
});
