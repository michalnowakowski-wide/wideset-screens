import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconCalendar, IconFolder } from 'src/icons';
import { describe, expect, it, vi } from 'vitest';

import { Avatar } from '../avatar/Avatar';
import { Select } from './Select';

const baseOptions = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk' },
];

describe('Select', () => {
  describe('Basic rendering', () => {
    it('renders select trigger', () => {
      render(<Select options={baseOptions} placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      expect(trigger).toBeInTheDocument();
    });

    it('renders placeholder text', () => {
      render(<Select options={baseOptions} placeholder="Select country" />);
      expect(screen.getByText('Select country')).toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <Select options={baseOptions} className="custom-class" placeholder="Select" />,
      );
      const select = container.querySelector('.custom-class');
      expect(select).toBeInTheDocument();
    });

    it('renders options when opened', async () => {
      const user = userEvent.setup();
      render(<Select options={baseOptions} placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(trigger).toHaveAttribute('aria-expanded', 'true');
        },
        { timeout: 3000 },
      );

      await waitFor(
        () => {
          expect(screen.getByText('Poland')).toBeInTheDocument();
          expect(screen.getByText('USA')).toBeInTheDocument();
          expect(screen.getByText('Germany')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });
  });

  describe('Controlled and uncontrolled', () => {
    it('renders as uncontrolled by default, selecting the option will update the value', async () => {
      const user = userEvent.setup();
      render(<Select options={baseOptions} placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      expect(trigger).toHaveAttribute('data-placeholder');

      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Poland')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const polandOption = screen.getByText('Poland');
      await user.click(polandOption);

      await waitFor(
        () => {
          expect(screen.getByText('Poland')).toBeInTheDocument();
          expect(trigger).not.toHaveAttribute('data-placeholder');
        },
        { timeout: 3000 },
      );
    });

    it('uses defaultValue for uncontrolled select', async () => {
      const user = userEvent.setup();
      render(<Select options={baseOptions} defaultValue="poland" placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          const polandOptions = screen.getAllByText('Poland');
          const polandOption = polandOptions.find((el) => el.closest('[data-state="checked"]'));
          expect(polandOption).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });

    it('uses value for controlled select', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();
      render(
        <Select
          options={baseOptions}
          value="poland"
          onValueChange={handleValueChange}
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          const polandOptions = screen.getAllByText('Poland');
          const polandOption = polandOptions.find((el) => el.closest('[data-state="checked"]'));
          expect(polandOption).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });

    it('calls onValueChange when option is selected', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();
      render(
        <Select
          options={baseOptions}
          onValueChange={handleValueChange}
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Poland')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const polandOption = screen.getByText('Poland');
      await user.click(polandOption);

      expect(handleValueChange).toHaveBeenCalledTimes(1);
      expect(handleValueChange).toHaveBeenCalledWith('poland');
    });

    it('can be cleared in controlled mode', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();
      const { rerender } = render(
        <Select
          options={baseOptions}
          value="poland"
          onValueChange={handleValueChange}
          clearable
          placeholder="Select country"
        />,
      );

      await waitFor(() => {
        const clearButton = screen.getByLabelText('Clear selection');
        expect(clearButton).toBeInTheDocument();
      });

      const clearButton = screen.getByLabelText('Clear selection');
      await user.click(clearButton);

      expect(handleValueChange).toHaveBeenCalledTimes(1);
      expect(handleValueChange).toHaveBeenCalledWith('');

      rerender(
        <Select
          options={baseOptions}
          value=""
          onValueChange={handleValueChange}
          clearable
          placeholder="Select country"
        />,
      );

      await waitFor(() => {
        expect(screen.getByText('Select country')).toBeInTheDocument();
      });
    });

    it('can be cleared in uncontrolled mode', async () => {
      const user = userEvent.setup();
      render(
        <Select
          options={baseOptions}
          defaultValue="poland"
          clearable
          placeholder="Select country"
        />,
      );

      await waitFor(
        () => {
          const clearButton = screen.getByLabelText('Clear selection');
          expect(clearButton).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const clearButton = screen.getByLabelText('Clear selection');
      await user.click(clearButton);

      await waitFor(
        () => {
          expect(screen.getByText('Select country')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });
  });

  describe('Disabled state', () => {
    it('renders as disabled when disabled prop is true', () => {
      render(<Select options={baseOptions} disabled placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      expect(trigger).toHaveAttribute('data-disabled', 'true');
    });

    it('does not open when disabled', async () => {
      const user = userEvent.setup();
      render(<Select options={baseOptions} disabled placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(() => {
        expect(screen.queryByText('Poland')).not.toBeInTheDocument();
      });
    });
  });

  describe('Variant state', () => {
    it('applies danger attribute when variant is danger', () => {
      render(<Select options={baseOptions} variant="danger" placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      expect(trigger).toHaveAttribute('data-danger', 'true');
    });

    it('does not apply danger attribute when variant is primary', () => {
      render(<Select options={baseOptions} variant="primary" placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      expect(trigger).toHaveAttribute('data-danger', 'false');
    });
  });

  describe('Allow clear', () => {
    it('does not show clear button without clearable', () => {
      render(<Select options={baseOptions} defaultValue="poland" placeholder="Select country" />);
      expect(screen.queryByLabelText('Clear selection')).not.toBeInTheDocument();
    });

    it('does not show clear button when no value is selected', () => {
      render(<Select options={baseOptions} clearable placeholder="Select country" />);
      expect(screen.queryByLabelText('Clear selection')).not.toBeInTheDocument();
    });

    it('shows clear button when value is selected and clearable is true', async () => {
      render(
        <Select
          options={baseOptions}
          defaultValue="poland"
          clearable
          placeholder="Select country"
        />,
      );

      await waitFor(
        () => {
          const clearButton = screen.getByLabelText('Clear selection');
          expect(clearButton).toBeInTheDocument();
        },
        { timeout: 3000 },
      );
    });

    it('calls onClear when clear button is clicked', async () => {
      const user = userEvent.setup();
      const handleClear = vi.fn();
      render(
        <Select
          options={baseOptions}
          defaultValue="poland"
          clearable
          onClear={handleClear}
          placeholder="Select country"
        />,
      );

      await waitFor(
        () => {
          const clearButton = screen.getByLabelText('Clear selection');
          expect(clearButton).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const clearButton = screen.getByLabelText('Clear selection');
      await user.click(clearButton);

      expect(handleClear).toHaveBeenCalledTimes(1);
    });

    it('does not show clear button when disabled', async () => {
      const user = userEvent.setup();
      render(
        <Select
          options={baseOptions}
          defaultValue="poland"
          clearable
          disabled
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(() => {
        expect(screen.queryByLabelText('Clear selection')).not.toBeInTheDocument();
      });
    });
  });

  describe('Options with prefix', () => {
    const prefixOptions = [
      {
        label: 'Calendar Events',
        value: 'calendar',
        prefix: <IconCalendar className="text-dynamic-secondary-default size-8" />,
      },
      {
        label: 'Project Files',
        value: 'files',
        prefix: <IconFolder className="text-dynamic-secondary-default size-8" />,
      },
      {
        label: 'John Doe',
        value: 'user',
        prefix: (
          <Avatar
            size="xs"
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
            initials="JD"
          />
        ),
      },
    ];

    it('renders options with prefix icons', async () => {
      const user = userEvent.setup();
      render(<Select options={prefixOptions} placeholder="Select option" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Calendar Events')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const svgIcons = document.querySelectorAll('svg');
      expect(svgIcons.length).toBeGreaterThan(0);
    });

    it('displays prefix in trigger when option is selected', async () => {
      const user = userEvent.setup();
      render(<Select options={prefixOptions} placeholder="Select option" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Calendar Events')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const calendarOption = screen.getByText('Calendar Events');
      await user.click(calendarOption);

      await waitFor(
        () => {
          const svgIcons = document.querySelectorAll('svg');
          expect(svgIcons.length).toBeGreaterThan(0);
        },
        { timeout: 3000 },
      );
    });
  });

  describe('Disabled options', () => {
    it('renders disabled options', async () => {
      const user = userEvent.setup();
      render(<Select options={baseOptions} placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Canada')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const canadaOption = screen.getByText('Canada');
      expect(canadaOption.closest('[data-disabled]')).toBeInTheDocument();
    });

    it('does not select disabled option when clicked', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();
      render(
        <Select
          options={baseOptions}
          onValueChange={handleValueChange}
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(screen.getByText('Canada')).toBeInTheDocument();
        },
        { timeout: 3000 },
      );

      const canadaOption = screen.getByText('Canada');
      await user.click(canadaOption);

      expect(handleValueChange).not.toHaveBeenCalled();
    });
  });

  describe('HTML attributes', () => {
    it('forwards HTML attributes', () => {
      render(
        <Select
          options={baseOptions}
          id="test-id"
          name="country"
          data-testid="custom-select"
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      expect(trigger).toHaveAttribute('id', 'test-id');
      expect(trigger).toHaveAttribute('name', 'country');
      expect(trigger).toHaveAttribute('data-testid', 'custom-select');
    });
  });

  describe('Hide arrow', () => {
    it('shows arrow by default', () => {
      render(<Select options={baseOptions} placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      const arrowIcon = trigger.querySelector('svg');
      expect(arrowIcon).toBeInTheDocument();
    });

    it('hides arrow when hideArrow is true', () => {
      render(<Select options={baseOptions} hideArrow placeholder="Select country" />);
      const trigger = screen.getByRole('combobox');
      const arrowIcon = trigger.querySelector('svg');
      expect(arrowIcon).not.toBeInTheDocument();
    });
  });

  describe('onOpenChange callback', () => {
    it('calls onOpenChange when dropdown opens', async () => {
      const user = userEvent.setup();
      const handleOpenChange = vi.fn();
      render(
        <Select
          options={baseOptions}
          onOpenChange={handleOpenChange}
          placeholder="Select country"
        />,
      );
      const trigger = screen.getByRole('combobox');
      await user.click(trigger);

      await waitFor(
        () => {
          expect(handleOpenChange).toHaveBeenCalledWith(true);
        },
        { timeout: 3000 },
      );
    });
  });
});

describe('Select Snapshots', () => {
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
  const presets: Array<'border' | 'ghost'> = ['border', 'ghost'];

  sizes.forEach((size) => {
    describe(`Size: ${size}`, () => {
      presets.forEach((preset) => {
        it(`matches snapshot for ${preset} ${size}`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} with value`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              defaultValue="poland"
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} disabled`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              disabled
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} with danger variant`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              variant="danger"
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} with clearable`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              defaultValue="poland"
              clearable
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} with hideArrow`, () => {
          const { container } = render(
            <Select
              options={baseOptions}
              size={size}
              preset={preset}
              hideArrow
              placeholder="Select country"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });

  describe('With prefix options', () => {
    const prefixOptions = [
      {
        label: 'Calendar Events',
        value: 'calendar',
        prefix: <IconCalendar className="text-dynamic-secondary-default size-8" />,
      },
      {
        label: 'Project Files',
        value: 'files',
        prefix: <IconFolder className="text-dynamic-secondary-default size-8" />,
      },
    ];

    it('matches snapshot with prefix options', () => {
      const { container } = render(<Select options={prefixOptions} placeholder="Select option" />);
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with prefix option selected', () => {
      const { container } = render(
        <Select options={prefixOptions} defaultValue="calendar" placeholder="Select option" />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  describe('Sub-components snapshots', () => {
    it('matches snapshot with Select.Root and Select.Trigger', () => {
      const { container } = render(
        <Select.Root>
          <Select.Trigger>
            <Select.Value placeholder="Select option" />
          </Select.Trigger>
        </Select.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with Select.Group and Select.Label', () => {
      const { container } = render(
        <Select.Root>
          <Select.Trigger>
            <Select.Value placeholder="Select option" />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              <Select.Label>Group 1</Select.Label>
              <Select.Option value="option1">Option 1</Select.Option>
            </Select.Group>
          </Select.Content>
        </Select.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with Select.Separator', () => {
      const { container } = render(
        <Select.Root>
          <Select.Trigger>
            <Select.Value placeholder="Select option" />
          </Select.Trigger>
          <Select.Content>
            <Select.Group>
              <Select.Option value="option1">Option 1</Select.Option>
            </Select.Group>
            <Select.Separator />
            <Select.Group>
              <Select.Option value="option2">Option 2</Select.Option>
            </Select.Group>
          </Select.Content>
        </Select.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
