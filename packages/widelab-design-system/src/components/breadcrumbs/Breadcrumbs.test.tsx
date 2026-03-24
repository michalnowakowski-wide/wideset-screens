import { render, screen } from '@testing-library/react';
import { IconCalendar, IconInfo, IconWarning } from 'src/icons';
import { describe, expect, it } from 'vitest';

import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('should render breadcrumbs with items', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(screen.getByText('Page 1')).toBeInTheDocument();
    expect(screen.getByText('Page 2')).toBeInTheDocument();
    expect(screen.getByText('Page 3')).toBeInTheDocument();
  });

  it('should render with aria-label', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(screen.getByLabelText('Breadcrumb')).toBeInTheDocument();
  });

  it('should render icons when children are provided', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item>
          <IconWarning data-testid="warning-icon" />
          <span>Page 1</span>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item>
          <IconInfo data-testid="info-icon" />
          <span>Page 2</span>
        </Breadcrumbs.Item>
        <Breadcrumbs.Item>
          <IconCalendar data-testid="calendar-icon" />
          <span>Page 3</span>
        </Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(screen.getByTestId('warning-icon')).toBeInTheDocument();
    expect(screen.getByTestId('info-icon')).toBeInTheDocument();
    expect(screen.getByTestId('calendar-icon')).toBeInTheDocument();
  });

  it('should render icons with asChild prop', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item asChild>
          <a href="/">
            <IconWarning data-testid="warning-icon" /> <span>Page 1</span>
          </a>
        </Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(screen.getByRole('link')).toHaveAttribute('href', '/');
    expect(screen.getByTestId('warning-icon')).toBeInTheDocument();
    expect(screen.getByText('Page 1')).toBeInTheDocument();
  });

  it('should render only first divider as slash when separator is arrow', () => {
    const { container } = render(
      <Breadcrumbs separator="arrow">
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    const dividers = container.querySelectorAll('div');
    expect(dividers.length).toEqual(2);
    const dividersWithSlash = Array.from(dividers).filter((div) => div.textContent === '/');
    expect(dividersWithSlash.length).toEqual(1);
  });

  it('should render all dividers as slashes when separator is slash', () => {
    const { container } = render(
      <Breadcrumbs separator="slash">
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    const dividers = container.querySelectorAll('div');
    const dividersWithSlash = Array.from(dividers).filter((div) => div.textContent === '/');
    expect(dividersWithSlash.length).toEqual(2);
  });

  it('should not render separators when separator is false', () => {
    const { container } = render(
      <Breadcrumbs separator={false}>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    const dividers = container.querySelectorAll('div');
    const dividerWithSlash = Array.from(dividers).find((div) => div.textContent === '/');
    const svgElements = container.querySelectorAll('svg');
    expect(dividerWithSlash).toBeUndefined();
    expect(svgElements.length).toBe(0);
  });

  it('should render custom divider content when children are provided', () => {
    render(
      <Breadcrumbs separator={false}>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Divider data-testid="custom-divider">-</Breadcrumbs.Divider>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(screen.getByTestId('custom-divider')).toBeInTheDocument();
    expect(screen.getByTestId('custom-divider')).toHaveTextContent('-');
  });

  it('should set aria-disabled on last item', () => {
    render(
      <Breadcrumbs>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    const buttons = screen.getAllByRole('button');
    const lastButton = buttons[buttons.length - 1];
    expect(lastButton).toHaveAttribute('aria-disabled', 'true');
  });

  it('should match snapshot for breadcrumbs with slash separator', () => {
    const { container } = render(
      <Breadcrumbs separator="slash">
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
        <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('should match snapshot for composable breadcrumbs', () => {
    const { container } = render(
      <Breadcrumbs separator={false}>
        <Breadcrumbs.Item>Page 1</Breadcrumbs.Item>
        <Breadcrumbs.Divider>/</Breadcrumbs.Divider>
        <Breadcrumbs.Item>Page 2</Breadcrumbs.Item>
        <Breadcrumbs.Divider>/</Breadcrumbs.Divider>
        <Breadcrumbs.Item>Page 3</Breadcrumbs.Item>
      </Breadcrumbs>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });
});
