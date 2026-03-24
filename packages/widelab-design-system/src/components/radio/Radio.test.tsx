import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Radio } from './Radio';

describe('Radio', () => {
  it('renders without label', () => {
    render(
      <Radio.Group>
        <Radio value="option1" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).toBeInTheDocument();
  });

  it('renders with label', () => {
    render(
      <Radio.Group>
        <Radio value="option1" label="Test radio button" />
      </Radio.Group>,
    );
    expect(screen.getByText('Test radio button')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders with label and description', () => {
    render(
      <Radio.Group>
        <Radio value="option1" label="Test radio button" description="This is a description" />
      </Radio.Group>,
    );
    expect(screen.getByText('Test radio button')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Radio.Group>
        <Radio value="option1" className="custom-class" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).toHaveClass('custom-class');
  });

  it('renders as unchecked by default', () => {
    render(
      <Radio.Group>
        <Radio value="option1" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).not.toBeChecked();
  });

  it('renders as checked when value matches group value', () => {
    render(
      <Radio.Group value="option1">
        <Radio value="option1" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).toBeChecked();
  });

  it('can be selected', async () => {
    const user = userEvent.setup();
    render(
      <Radio.Group>
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
      </Radio.Group>,
    );
    const radio1 = screen.getByRole('radio', { name: 'Option 1' });
    const radio2 = screen.getByRole('radio', { name: 'Option 2' });

    expect(radio1).not.toBeChecked();
    expect(radio2).not.toBeChecked();

    await user.click(radio1);
    expect(radio1).toBeChecked();
    expect(radio2).not.toBeChecked();

    await user.click(radio2);
    expect(radio1).not.toBeChecked();
    expect(radio2).toBeChecked();
  });

  it('is disabled when disabled prop is true', async () => {
    const user = userEvent.setup();
    render(
      <Radio.Group>
        <Radio value="option1" disabled label="Disabled radio button" />
      </Radio.Group>,
    );

    const radio = screen.getByRole('radio');
    expect(radio).toBeDisabled();

    expect(radio).not.toBeChecked();
    await user.click(radio);
    expect(radio).not.toBeChecked();
  });

  it('forwards HTML attributes', () => {
    render(
      <Radio.Group>
        <Radio
          value="option1"
          data-testid="custom-radio"
          aria-label="Custom radio button"
          aria-describedby="description"
        />
      </Radio.Group>,
    );
    const radio = screen.getByTestId('custom-radio');
    expect(radio).toHaveAttribute('aria-label', 'Custom radio button');
    expect(radio).toHaveAttribute('aria-describedby', 'description');
  });

  it('uses custom id when provided', () => {
    render(
      <Radio.Group>
        <Radio value="option1" id="custom-id" label="Test" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).toHaveAttribute('id', 'custom-id');
  });

  it('generates id when not provided', () => {
    render(
      <Radio.Group>
        <Radio value="option1" label="Test" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    const id = radio.getAttribute('id');
    expect(id).not.toBeNull();
  });

  it('associates label with radio button via id', () => {
    render(
      <Radio.Group>
        <Radio value="option1" id="test-id" label="Test radio button" />
      </Radio.Group>,
    );
    const label = screen.getByText('Test radio button');
    expect(label).toHaveAttribute('for', 'test-id');
  });

  it('calls onValueChange when radio button is selected', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <Radio.Group onValueChange={handleChange}>
        <Radio value="option1" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');

    await user.click(radio);
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith('option1');
  });

  it('uses defaultValue for uncontrolled radio group', () => {
    render(
      <Radio.Group defaultValue="option1">
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
      </Radio.Group>,
    );
    const radio1 = screen.getByRole('radio', { name: 'Option 1' });
    const radio2 = screen.getByRole('radio', { name: 'Option 2' });
    expect(radio1).toBeChecked();
    expect(radio2).not.toBeChecked();
  });

  it('can be uncontrolled with defaultValue and still toggle', async () => {
    const user = userEvent.setup();
    render(
      <Radio.Group defaultValue="option1">
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
      </Radio.Group>,
    );
    const radio1 = screen.getByRole('radio', { name: 'Option 1' });
    const radio2 = screen.getByRole('radio', { name: 'Option 2' });

    expect(radio1).toBeChecked();
    expect(radio2).not.toBeChecked();

    await user.click(radio2);
    expect(radio1).not.toBeChecked();
    expect(radio2).toBeChecked();
  });

  it('applies required attribute', () => {
    render(
      <Radio.Group required>
        <Radio value="option1" />
      </Radio.Group>,
    );
    const radioGroup = screen.getByRole('radiogroup');
    expect(radioGroup).toHaveAttribute('aria-required');
  });

  it('applies value attribute', () => {
    render(
      <Radio.Group>
        <Radio value="custom-value" />
      </Radio.Group>,
    );
    const radio = screen.getByRole('radio');
    expect(radio).toHaveAttribute('value', 'custom-value');
  });

  it('renders with Radio.Label as children', () => {
    render(
      <Radio.Group>
        <Radio value="option1">
          <Radio.Label>Test radio button</Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    expect(screen.getByText('Test radio button')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('renders with Radio.Label and Radio.Description as children', () => {
    render(
      <Radio.Group>
        <Radio value="option1">
          <Radio.Label>Test radio button</Radio.Label>
          <Radio.Description>This is a description</Radio.Description>
        </Radio>
      </Radio.Group>,
    );
    expect(screen.getByText('Test radio button')).toBeInTheDocument();
    expect(screen.getByText('This is a description')).toBeInTheDocument();
    expect(screen.getByRole('radio')).toBeInTheDocument();
  });

  it('associates Radio.Label with radio button via id and htmlFor prop', () => {
    render(
      <Radio.Group>
        <Radio value="option1" id="test-id">
          <Radio.Label htmlFor="test-id">Test radio button</Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    const label = screen.getByText('Test radio button');
    expect(label).toHaveAttribute('for', 'test-id');
  });

  it('forwards HTML attributes to Radio.Label', () => {
    render(
      <Radio.Group>
        <Radio value="option1" id="test-id">
          <Radio.Label
            htmlFor="test-id"
            data-testid="custom-label"
            className="custom-label-class"
            aria-label="Custom label"
          >
            Test radio button
          </Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    const label = screen.getByTestId('custom-label');
    expect(label).toHaveClass('custom-label-class');
    expect(label).toHaveAttribute('aria-label', 'Custom label');
  });

  it('forwards HTML attributes to Radio.Description', () => {
    render(
      <Radio.Group>
        <Radio value="option1">
          <Radio.Label>Test radio button</Radio.Label>
          <Radio.Description
            data-testid="custom-description"
            className="custom-description-class"
            aria-label="Custom description"
          >
            This is a description
          </Radio.Description>
        </Radio>
      </Radio.Group>,
    );
    const description = screen.getByTestId('custom-description');
    expect(description).toHaveClass('custom-description-class');
    expect(description).toHaveAttribute('aria-label', 'Custom description');
  });

  it('can be selected when using Radio.Label', async () => {
    const user = userEvent.setup();
    render(
      <Radio.Group>
        <Radio value="option1" id="option1">
          <Radio.Label htmlFor="option1">Option 1</Radio.Label>
        </Radio>
        <Radio value="option2" id="option2">
          <Radio.Label htmlFor="option2">Option 2</Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    const radio1 = screen.getByRole('radio', { name: 'Option 1' });
    const radio2 = screen.getByRole('radio', { name: 'Option 2' });

    expect(radio1).not.toBeChecked();
    expect(radio2).not.toBeChecked();

    await user.click(radio1);
    expect(radio1).toBeChecked();
    expect(radio2).not.toBeChecked();

    await user.click(radio2);
    expect(radio1).not.toBeChecked();
    expect(radio2).toBeChecked();
  });

  it('is disabled when disabled prop is true with Radio.Label', async () => {
    const user = userEvent.setup();
    render(
      <Radio.Group>
        <Radio value="option1" disabled>
          <Radio.Label>Disabled radio button</Radio.Label>
        </Radio>
      </Radio.Group>,
    );

    const radio = screen.getByRole('radio');
    expect(radio).toBeDisabled();

    expect(radio).not.toBeChecked();
    await user.click(radio);
    expect(radio).not.toBeChecked();
  });
});

describe('RadioGroup', () => {
  it('renders with children', () => {
    render(
      <Radio.Group>
        <Radio value="option1" label="Option 1" />
        <Radio value="option2" label="Option 2" />
      </Radio.Group>,
    );
    expect(screen.getByText('Option 1')).toBeInTheDocument();
    expect(screen.getByText('Option 2')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(2);
  });
});

// Snapshot Tests
describe('Radio Snapshots', () => {
  it('matches snapshot for default radio button', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-1" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for radio button with label', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-2" label="Test radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for radio button with label and description', () => {
    const { container } = render(
      <Radio.Group>
        <Radio
          value="option1"
          id="snapshot-3"
          label="Test radio button"
          description="This is a description"
        />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for small radio button', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-4" size="sm" label="Small radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for large radio button', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-5" size="lg" label="Large radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for danger variant', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-6" variant="danger" label="Danger radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for checked radio button', () => {
    const { container } = render(
      <Radio.Group value="option1">
        <Radio value="option1" id="snapshot-7" label="Checked radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled radio button', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-8" disabled label="Disabled radio button" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled checked radio button', () => {
    const { container } = render(
      <Radio.Group value="option1">
        <Radio value="option1" id="snapshot-9" disabled label="Disabled checked" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for radio button with Radio.Label', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-10">
          <Radio.Label>Test radio button</Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for radio button with Radio.Label and Radio.Description', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-11">
          <Radio.Label>Test radio button</Radio.Label>
          <Radio.Description>This is a description</Radio.Description>
        </Radio>
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for disabled radio button with Radio.Label', () => {
    const { container } = render(
      <Radio.Group>
        <Radio value="option1" id="snapshot-12" disabled>
          <Radio.Label>Disabled radio button</Radio.Label>
        </Radio>
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});

describe('RadioGroup Snapshots', () => {
  it('matches snapshot for vertical group', () => {
    const { container } = render(
      <Radio.Group orientation="vertical">
        <Radio value="option1" id="group-1-1" label="Option 1" />
        <Radio value="option2" id="group-1-2" label="Option 2" />
        <Radio value="option3" id="group-1-3" label="Option 3" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });

  it('matches snapshot for horizontal group', () => {
    const { container } = render(
      <Radio.Group orientation="horizontal">
        <Radio value="option1" id="group-2-1" label="Option 1" />
        <Radio value="option2" id="group-2-2" label="Option 2" />
        <Radio value="option3" id="group-2-3" label="Option 3" />
      </Radio.Group>,
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
