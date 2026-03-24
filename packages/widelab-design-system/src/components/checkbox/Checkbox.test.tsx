import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('renders without label', () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(<Checkbox label="Test checkbox" />);
    expect(screen.getByText('Test checkbox')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('renders with label and description', () => {
    render(<Checkbox label="Test checkbox" description="This is a description" />);
    expect(screen.getByText('Test checkbox')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Checkbox className="custom-class" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveClass('custom-class');
  });

  it('renders as unchecked by default', () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('renders as checked when checked prop is true', () => {
    render(<Checkbox checked />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('renders as indeterminate when checked prop is "indeterminate"', () => {
    render(<Checkbox checked="indeterminate" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('data-state', 'indeterminate');
  });

  it('can be toggled', async () => {
    const user = userEvent.setup();
    render(<Checkbox />);
    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('is disabled when disabled prop is true', async () => {
    const user = userEvent.setup();
    render(<Checkbox disabled label="Disabled checkbox" />);

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('forwards HTML attributes', () => {
    render(
      <Checkbox
        data-testid="custom-checkbox"
        aria-label="Custom checkbox"
        aria-describedby="description"
      />,
    );
    const checkbox = screen.getByTestId('custom-checkbox');
    expect(checkbox).toHaveAttribute('aria-label', 'Custom checkbox');
    expect(checkbox).toHaveAttribute('aria-describedby', 'description');
  });

  it('uses custom id when provided', () => {
    render(<Checkbox id="custom-id" label="Test" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('id', 'custom-id');
  });

  it('generates id when not provided', () => {
    render(<Checkbox label="Test" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox.getAttribute('id')).not.toBeNull();
  });

  it('associates label with checkbox via id', () => {
    render(<Checkbox id="test-id" label="Test checkbox" />);
    const label = screen.getByText('Test checkbox');
    expect(label).toHaveAttribute('for', 'test-id');
  });

  it('calls onCheckedChange when checkbox is clicked', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Checkbox onCheckedChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox');

    await user.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('calls onCheckedChange with false when unchecking', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Checkbox checked onCheckedChange={handleChange} />);
    const checkbox = screen.getByRole('checkbox');

    await user.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(false);
  });

  it('uses defaultChecked for uncontrolled checkbox', () => {
    render(<Checkbox defaultChecked />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('can be uncontrolled with defaultChecked and still toggle', async () => {
    const user = userEvent.setup();
    render(<Checkbox defaultChecked />);
    const checkbox = screen.getByRole('checkbox');

    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it('applies required attribute', () => {
    render(<Checkbox required />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-required');
  });

  it('applies value attribute', () => {
    render(<Checkbox value="custom-value" />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('value', 'custom-value');
  });

  it('applies default value "on" when value is not provided', () => {
    render(<Checkbox />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('value', 'on');
  });

  it('renders with Checkbox.Label as children', () => {
    render(
      <Checkbox>
        <Checkbox.Label>Test checkbox</Checkbox.Label>
      </Checkbox>,
    );
    expect(screen.getByText('Test checkbox')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('renders with Checkbox.Label and Checkbox.Description as children', () => {
    render(
      <Checkbox>
        <Checkbox.Label>Test checkbox</Checkbox.Label>
        <Checkbox.Description>This is a description</Checkbox.Description>
      </Checkbox>,
    );
    expect(screen.getByText('Test checkbox')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  it('associates Checkbox.Label with checkbox via id and htmlFor prop', () => {
    render(
      <Checkbox id="test-id">
        <Checkbox.Label htmlFor="test-id">Test checkbox</Checkbox.Label>
      </Checkbox>,
    );
    const label = screen.getByText('Test checkbox');
    expect(label).toHaveAttribute('for', 'test-id');
  });

  it('forwards HTML attributes to Checkbox.Label', () => {
    render(
      <Checkbox id="test-id">
        <Checkbox.Label
          htmlFor="test-id"
          data-testid="custom-label"
          className="custom-label-class"
          aria-label="Custom label"
        >
          Test checkbox
        </Checkbox.Label>
      </Checkbox>,
    );
    const label = screen.getByTestId('custom-label');
    expect(label).toHaveClass('custom-label-class');
    expect(label).toHaveAttribute('aria-label', 'Custom label');
  });

  it('forwards HTML attributes to Checkbox.Description', () => {
    render(
      <Checkbox>
        <Checkbox.Label>Test checkbox</Checkbox.Label>
        <Checkbox.Description
          data-testid="custom-description"
          className="custom-description-class"
          aria-label="Custom description"
        >
          This is a description
        </Checkbox.Description>
      </Checkbox>,
    );
    const description = screen.getByTestId('custom-description');
    expect(description).toHaveClass('custom-description-class');
    expect(description).toHaveAttribute('aria-label', 'Custom description');
  });

  it('can be toggled when using Checkbox.Label', async () => {
    const user = userEvent.setup();
    render(
      <Checkbox id="checkbox1">
        <Checkbox.Label htmlFor="checkbox1">Option 1</Checkbox.Label>
      </Checkbox>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Option 1' });

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('is disabled when disabled prop is true with Checkbox.Label', async () => {
    const user = userEvent.setup();
    render(
      <Checkbox disabled>
        <Checkbox.Label>Disabled checkbox</Checkbox.Label>
      </Checkbox>,
    );

    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeDisabled();

    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('calls onCheckedChange when checkbox with Checkbox.Label is clicked', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <Checkbox id="checkbox1" onCheckedChange={handleChange}>
        <Checkbox.Label htmlFor="checkbox1">Option 1</Checkbox.Label>
      </Checkbox>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Option 1' });

    await user.click(checkbox);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('uses defaultChecked for uncontrolled checkbox with Checkbox.Label', () => {
    render(
      <Checkbox defaultChecked>
        <Checkbox.Label>Option 1</Checkbox.Label>
      </Checkbox>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Option 1' });
    expect(checkbox).toBeChecked();
  });

  it('can be uncontrolled with defaultChecked and still toggle when using Checkbox.Label', async () => {
    const user = userEvent.setup();
    render(
      <Checkbox defaultChecked>
        <Checkbox.Label>Option 1</Checkbox.Label>
      </Checkbox>,
    );
    const checkbox = screen.getByRole('checkbox', { name: 'Option 1' });

    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });
});

describe('CheckboxGroup', () => {
  it('renders with children', () => {
    render(
      <Checkbox.Group>
        <Checkbox label="Option 1" />
        <Checkbox label="Option 2" />
        <Checkbox label="Option 3" />
      </Checkbox.Group>,
    );
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getByText('Option 3')).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox')).toHaveLength(3);
  });
});

// Snapshot Tests
describe('Checkbox Snapshots', () => {
  it('matches snapshot for default checkbox', () => {
    const { container } = render(<Checkbox id="snapshot-1" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checkbox with label', () => {
    const { container } = render(<Checkbox id="snapshot-2" label="Test checkbox" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checkbox with label and description', () => {
    const { container } = render(
      <Checkbox id="snapshot-3" label="Test checkbox" description="This is a description" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for small checkbox', () => {
    const { container } = render(<Checkbox id="snapshot-4" size="sm" label="Small checkbox" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for danger variant', () => {
    const { container } = render(
      <Checkbox id="snapshot-5" variant="danger" label="Danger checkbox" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checked checkbox', () => {
    const { container } = render(<Checkbox id="snapshot-6" checked label="Checked checkbox" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for indeterminate checkbox', () => {
    const { container } = render(
      <Checkbox id="snapshot-7" checked="indeterminate" label="Indeterminate checkbox" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled checkbox', () => {
    const { container } = render(<Checkbox id="snapshot-8" disabled label="Disabled checkbox" />);
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled checked checkbox', () => {
    const { container } = render(
      <Checkbox id="snapshot-9" disabled checked label="Disabled checked" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checkbox with custom className', () => {
    const { container } = render(
      <Checkbox id="snapshot-10" className="custom-class" label="Custom" />,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checkbox with Checkbox.Label', () => {
    const { container } = render(
      <Checkbox id="snapshot-11">
        <Checkbox.Label>Test checkbox</Checkbox.Label>
      </Checkbox>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checkbox with Checkbox.Label and Checkbox.Description', () => {
    const { container } = render(
      <Checkbox id="snapshot-12">
        <Checkbox.Label>Test checkbox</Checkbox.Label>
        <Checkbox.Description>This is a description</Checkbox.Description>
      </Checkbox>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled checkbox with Checkbox.Label', () => {
    const { container } = render(
      <Checkbox id="snapshot-13" disabled>
        <Checkbox.Label>Disabled checkbox</Checkbox.Label>
      </Checkbox>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});

describe('CheckboxGroup Snapshots', () => {
  it('matches snapshot for vertical group', () => {
    const { container } = render(
      <Checkbox.Group orientation="vertical">
        <Checkbox id="group-1-1" label="Option 1" />
        <Checkbox id="group-1-2" label="Option 2" />
        <Checkbox id="group-1-3" label="Option 3" />
      </Checkbox.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for horizontal group', () => {
    const { container } = render(
      <Checkbox.Group orientation="horizontal">
        <Checkbox id="group-2-1" label="Option 1" />
        <Checkbox id="group-2-2" label="Option 2" />
        <Checkbox id="group-2-3" label="Option 3" />
      </Checkbox.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
