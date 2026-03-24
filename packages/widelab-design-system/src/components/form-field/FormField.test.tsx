import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { FormField } from './FormField';

describe('FormField', () => {
  it('renders children and label', () => {
    render(
      <FormField label="My Label">
        <div data-testid="child">Child</div>
      </FormField>,
    );

    expect(screen.getByText('My Label')).toBeInTheDocument();
    expect(screen.getByTestId('child')).toBeInTheDocument();
  });

  it('applies custom className on container', () => {
    const { container } = render(
      <FormField label="Label" className="custom-class">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('applies vertical layout by default', () => {
    const { container, rerender } = render(
      <FormField label="Label">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toHaveClass('flex-col');

    rerender(
      <FormField variant="horizontal" label="My Label" helperText="My description">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toHaveClass('flex-row');
    expect(container.firstChild).toHaveClass('items-start');
    expect(screen.getByText('My description')).toBeInTheDocument();
  });

  it('renders helper text for error with icon when enabled', () => {
    const { container } = render(
      <FormField label="Label" errorText="Error message">
        <div>Child</div>
      </FormField>,
    );

    const helper = screen.getByText('Error message');
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass('text-semantic-negative');
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
  });

  it('renders helper text in default state without icon', () => {
    const { container } = render(
      <FormField label="Label" helperText="Helper message">
        <div>Child</div>
      </FormField>,
    );

    const helper = screen.getByText('Helper message');
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass('text-static-subtle');
    const svg = container.querySelector('svg');
    expect(svg).not.toBeInTheDocument();
  });

  it('renders default helper text', () => {
    render(
      <FormField label="Label" helperText="Some help">
        <div>Child</div>
      </FormField>,
    );

    const helper = screen.getByText('Some help');
    expect(helper).toBeInTheDocument();
    expect(helper).toHaveClass('text-static-subtle');
  });

  it('prioritizes errorText over helperText when both are provided', () => {
    render(
      <FormField label="Label" errorText="Error message" helperText="Helper message">
        <div>Child</div>
      </FormField>,
    );

    expect(screen.getByText('Error message')).toBeInTheDocument();
    expect(screen.queryByText('Helper message')).not.toBeInTheDocument();
  });

  it('does not render helper text element when no helper-related props provided', () => {
    render(
      <FormField label="Label" helperTextId="helper-id">
        <div>Child</div>
      </FormField>,
    );

    expect(document.querySelector('#helper-id')).not.toBeInTheDocument();
  });

  it('supports changing root WrapperComponent to fieldset', () => {
    const { container } = render(
      <FormField label="Label" WrapperComponent="fieldset">
        <div>Child</div>
      </FormField>,
    );

    expect((container.firstChild as HTMLElement).tagName).toBe('FIELDSET');
  });

  it('forwards FieldLabel props like aside', () => {
    render(
      <FormField label="Count" aside="5/10">
        <div>Child</div>
      </FormField>,
    );

    expect(screen.getByText('5/10')).toBeInTheDocument();
  });
});

describe('FormField Snapshots', () => {
  it('matches snapshot for default form field', () => {
    const { container } = render(
      <FormField label="Label" helperText="Help">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for horizontal variant', () => {
    const { container } = render(
      <FormField variant="horizontal" label="Label" helperText="Description">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with fieldset', () => {
    const { container } = render(
      <FormField WrapperComponent="fieldset" label="Label">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot with error and icon', () => {
    const { container } = render(
      <FormField label="Email" errorText="Invalid email">
        <div>Child</div>
      </FormField>,
    );

    expect(container.firstChild).toMatchSnapshot();
  });
});
