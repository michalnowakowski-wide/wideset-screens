import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { ComboBox } from './ComboBox';

const options = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk' },
];

const MockIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg data-testid="mock-icon" {...props}>
    <circle cx="12" cy="12" r="10" />
  </svg>
);

describe('ComboBox', () => {
  describe('rendering', () => {
    it('should render with placeholder', () => {
      render(<ComboBox options={options} placeholder="Select country" />);
      expect(screen.getByText('Select country')).toBeInTheDocument();
    });

    it('should render with defaultValue', () => {
      render(<ComboBox options={options} defaultValue="poland" />);
      expect(screen.getByText('Poland')).toBeInTheDocument();
    });

    it('should render with prefix icon', () => {
      render(
        <ComboBox options={options} placeholder="Select country">
          <ComboBox.Prefix>
            <ComboBox.Icon Icon={MockIcon} />
          </ComboBox.Prefix>
        </ComboBox>,
      );
      expect(screen.getByTestId('mock-icon')).toBeInTheDocument();
    });
  });

  describe('opening and closing', () => {
    it('should open dropdown on click and show options', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" />);

      await user.click(screen.getByText('Select country'));

      await waitFor(() => {
        expect(screen.getByText('Poland')).toBeInTheDocument();
        expect(screen.getByText('USA')).toBeInTheDocument();
        expect(screen.getByText('Germany')).toBeInTheDocument();
      });
    });

    it('should link the trigger to the listbox with aria-controls', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" />);

      await user.click(screen.getByText('Select country'));

      await waitFor(() => {
        const combobox = screen.getByRole('combobox');
        const listbox = screen.getByRole('listbox');

        expect(listbox).toHaveAttribute('id');
        expect(combobox).toHaveAttribute('aria-controls', listbox.id);
      });
    });

    it('should close dropdown on Escape', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" />);

      await user.click(screen.getByText('Select country'));
      await waitFor(() => {
        expect(screen.getByText('Poland')).toBeInTheDocument();
      });

      await user.keyboard('{Escape}');
      await waitFor(() => {
        expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
      });
    });
  });

  describe('filtering', () => {
    it('should filter options on typing', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" disallowCustomValue />);

      await user.click(screen.getByText('Select country'));
      await user.keyboard('pol');

      await waitFor(() => {
        const listItems = screen.getAllByRole('option');
        expect(listItems).toHaveLength(1);
        expect(listItems[0]).toHaveTextContent('Poland');
      });
    });

    it('should highlight the filtered option while typing', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" disallowCustomValue />);

      await user.click(screen.getByText('Select country'));
      await user.keyboard('pol');

      await waitFor(() => {
        expect(screen.getByRole('option', { name: 'Poland' })).toHaveAttribute(
          'data-highlighted',
          'true',
        );
      });
    });

    it('should clear the search filter after blur in disallowCustomValue mode', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" disallowCustomValue />);

      await user.click(screen.getByText('Select country'));
      await user.keyboard('pol');
      await user.tab();
      await user.click(screen.getByText('Select country'));

      await waitFor(() => {
        expect(screen.queryByDisplayValue('pol')).not.toBeInTheDocument();
        expect(screen.getByDisplayValue('')).toBeInTheDocument();
        const listItems = screen.getAllByRole('option');
        expect(listItems).toHaveLength(options.length);
      });
    });

    it('should clear the search filter after clicking outside in disallowCustomValue mode', async () => {
      const user = userEvent.setup();
      render(
        <>
          <ComboBox options={options} placeholder="Select country" disallowCustomValue />
          <button type="button">Outside</button>
        </>,
      );

      await user.click(screen.getByText('Select country'));
      await user.keyboard('pol');
      await user.click(screen.getByText('Outside'));
      await user.click(screen.getByText('Select country'));

      await waitFor(() => {
        expect(screen.queryByDisplayValue('pol')).not.toBeInTheDocument();
        expect(screen.getByDisplayValue('')).toBeInTheDocument();
        expect(screen.getAllByRole('option')).toHaveLength(options.length);
      });
    });
  });

  describe('selection', () => {
    it('should select option on click', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" onChange={onChange} />);

      await user.click(screen.getByText('Select country'));
      await waitFor(() => {
        expect(screen.getByText('Poland')).toBeInTheDocument();
      });

      await user.click(screen.getByText('Poland'));

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('poland');
        expect(screen.getByText('Poland')).toBeInTheDocument();
      });
    });

    it('should not select disabled option', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" onChange={onChange} />);

      await user.click(screen.getByText('Select country'));
      await waitFor(() => {
        expect(screen.getByText('Canada')).toBeInTheDocument();
      });

      await user.click(screen.getByText('Canada'));
      expect(onChange).not.toHaveBeenCalled();
    });

    it('should clear selected value when clear button is clicked', async () => {
      const onChange = vi.fn();
      const onClear = vi.fn();
      const user = userEvent.setup();
      render(
        <ComboBox
          options={options}
          placeholder="Select country"
          defaultValue="poland"
          clearable
          onChange={onChange}
          onClear={onClear}
        />,
      );

      await user.click(screen.getByLabelText('Clear selection'));

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('');
        expect(onClear).toHaveBeenCalled();
        expect(screen.getByText('Select country')).toBeInTheDocument();
      });
    });

    it('should show the clear button while typing', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" clearable />);

      await user.click(screen.getByText('Select country'));
      await user.keyboard('pol');

      await waitFor(() => {
        expect(screen.getByLabelText('Clear selection')).toBeInTheDocument();
      });
    });

    it('should leave combobox unselected when cleared in disallowCustomValue mode', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(
        <ComboBox
          options={options}
          placeholder="Select country"
          defaultValue="poland"
          disallowCustomValue
          onChange={onChange}
        />,
      );

      await user.click(screen.getByText('Poland'));
      await user.clear(screen.getByDisplayValue('Poland'));

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('');
        expect(screen.getByDisplayValue('')).toBeInTheDocument();
      });

      await user.tab();

      await waitFor(() => {
        expect(screen.getByText('Select country')).toBeInTheDocument();
      });
    });
  });

  describe('keyboard navigation', () => {
    it('should navigate with ArrowDown and select with Enter', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" onChange={onChange} />);

      await user.click(screen.getByText('Select country'));
      await user.keyboard('{ArrowDown}');
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('usa');
      });
    });

    it('should highlight the first enabled option when opening with a disabled first option', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(
        <ComboBox
          options={[
            { label: 'Canada', value: 'canada', disabled: true },
            { label: 'Poland', value: 'poland' },
            { label: 'USA', value: 'usa' },
          ]}
          placeholder="Select country"
          onChange={onChange}
        />,
      );

      await user.click(screen.getByText('Select country'));
      await user.keyboard('{Enter}');

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('poland');
      });
    });
  });

  describe('controlled mode', () => {
    it('should reflect external value changes', () => {
      const { rerender } = render(
        <ComboBox options={options} value="poland" placeholder="Select country" />,
      );
      expect(screen.getByText('Poland')).toBeInTheDocument();

      rerender(<ComboBox options={options} value="usa" placeholder="Select country" />);
      expect(screen.getByText('USA')).toBeInTheDocument();
    });
  });

  describe('custom value by default', () => {
    it('should update custom value while typing', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" onChange={onChange} />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('custom');

      await waitFor(() => {
        expect(onChange).toHaveBeenLastCalledWith('custom');
      });
    });

    it('should accept typed custom value on Enter', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" onChange={onChange} />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('custom text{Enter}');

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('custom text');
      });
    });

    it('should filter options while typing custom value', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('pol');

      await waitFor(() => {
        const listItems = screen.getAllByRole('option');
        expect(listItems).toHaveLength(1);
        expect(listItems[0]).toHaveTextContent('Poland');
        expect(listItems[0]).toHaveAttribute('data-highlighted', 'true');
      });
    });

    it('should commit typed custom value on blur', async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" onChange={onChange} />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('custom blur');
      await user.tab();

      await waitFor(() => {
        expect(onChange).toHaveBeenCalledWith('custom blur');
        expect(screen.getByText('custom blur')).toBeInTheDocument();
      });
    });

    it('should show typed custom value after blur in controlled mode', async () => {
      const user = userEvent.setup();

      const ControlledComboBox = () => {
        const [value, setValue] = React.useState('');

        return (
          <ComboBox
            options={options}
            placeholder="Type or select"
            value={value}
            onChange={setValue}
          />
        );
      };

      render(<ControlledComboBox />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('controlled blur');
      await user.tab();

      await waitFor(() => {
        expect(screen.getByText('controlled blur')).toBeInTheDocument();
      });
    });

    it('should show typed custom value after blur when clearable is enabled', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" clearable />);

      await user.click(screen.getByText('Type or select'));
      await user.keyboard('clearable blur');
      await user.tab();

      await waitFor(() => {
        expect(screen.getByText('clearable blur')).toBeInTheDocument();
      });
    });

    it('should show selected option label when reopened in custom value mode', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Type or select" defaultValue="poland" />);

      await user.click(screen.getByText('Poland'));

      await waitFor(() => {
        expect(screen.getByDisplayValue('Poland')).toBeInTheDocument();
      });
    });
  });

  describe('disabled state', () => {
    it('should not open when disabled', async () => {
      const user = userEvent.setup();
      render(<ComboBox options={options} placeholder="Select country" disabled />);

      await user.click(screen.getByText('Select country'));

      expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    });
  });

  describe('snapshots', () => {
    it('should match snapshot for default ComboBox', () => {
      const { container } = render(<ComboBox options={options} placeholder="Select country" />);
      expect(container).toMatchSnapshot();
    });

    it('should match snapshot with prefix icon', () => {
      const { container } = render(
        <ComboBox options={options} placeholder="Select country">
          <ComboBox.Prefix>
            <ComboBox.Icon Icon={MockIcon} />
          </ComboBox.Prefix>
        </ComboBox>,
      );
      expect(container).toMatchSnapshot();
    });

    it.each(['sm', 'md', 'lg'] as const)('should match snapshot for size="%s"', (size) => {
      const { container } = render(
        <ComboBox options={options} placeholder="Select country" size={size} />,
      );
      expect(container).toMatchSnapshot();
    });

    it('should match snapshot for danger variant', () => {
      const { container } = render(
        <ComboBox options={options} placeholder="Select country" variant="danger" />,
      );
      expect(container).toMatchSnapshot();
    });

    it('should match snapshot for disabled state', () => {
      const { container } = render(
        <ComboBox options={options} placeholder="Select country" disabled />,
      );
      expect(container).toMatchSnapshot();
    });

    it('should match snapshot for opened dropdown with options', async () => {
      const user = userEvent.setup();
      const { baseElement } = render(<ComboBox options={options} placeholder="Select country" />);

      await user.click(screen.getByText('Select country'));

      await waitFor(() => {
        expect(screen.getByRole('listbox')).toBeInTheDocument();
      });

      expect(baseElement).toMatchSnapshot();
    });
  });
});
