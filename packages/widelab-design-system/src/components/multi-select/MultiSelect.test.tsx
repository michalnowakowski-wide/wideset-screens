import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { MultiSelect } from './MultiSelect';

const baseOptions = [
  { label: 'Poland', value: 'poland' },
  { label: 'USA', value: 'usa' },
  { label: 'Germany', value: 'germany' },
  { label: 'Canada', value: 'canada', disabled: true },
  { label: 'UK', value: 'uk' },
];

describe('MultiSelect', () => {
  describe('Basic rendering', () => {
    it('renders trigger button', () => {
      render(<MultiSelect options={baseOptions} placeholder="Select countries" />);
      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('renders placeholder text', () => {
      render(<MultiSelect options={baseOptions} placeholder="Select countries" />);
      expect(screen.getByText('Select countries')).toBeInTheDocument();
    });

    it('renders options when opened', async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect
          options={baseOptions}
          placeholder="Select countries"
          data-testid="multi-select-trigger"
        />,
      );

      await user.click(screen.getByTestId('multi-select-trigger'));

      await waitFor(() => {
        expect(screen.getByText('Poland')).toBeInTheDocument();
        expect(screen.getByText('USA')).toBeInTheDocument();
        expect(screen.getByText('Germany')).toBeInTheDocument();
      });
    });
  });

  describe('Selection behavior', () => {
    it('updates value in uncontrolled mode', async () => {
      const user = userEvent.setup();
      render(
        <MultiSelect
          options={baseOptions}
          placeholder="Select countries"
          data-testid="multi-select-trigger"
        />,
      );

      await user.click(screen.getByTestId('multi-select-trigger'));
      await user.click(screen.getByText('Poland'));

      await waitFor(() => {
        expect(screen.getByLabelText('Remove Poland')).toBeInTheDocument();
      });
    });

    it('calls onValueChange in controlled mode', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();

      render(
        <MultiSelect
          options={baseOptions}
          value={['poland']}
          onValueChange={handleValueChange}
          placeholder="Select countries"
          data-testid="multi-select-trigger"
        />,
      );

      await user.click(screen.getByTestId('multi-select-trigger'));
      await user.click(screen.getByText('USA'));

      expect(handleValueChange).toHaveBeenCalledWith(['poland', 'usa']);
    });

    it('does not select disabled option', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();

      render(
        <MultiSelect
          options={baseOptions}
          onValueChange={handleValueChange}
          placeholder="Select countries"
          data-testid="multi-select-trigger"
        />,
      );

      await user.click(screen.getByTestId('multi-select-trigger'));
      await user.click(screen.getByText('Canada'));

      expect(handleValueChange).not.toHaveBeenCalled();
    });

    it('shows aggregated label when selected values exceed maxVisibleTags', () => {
      render(
        <MultiSelect
          options={baseOptions}
          defaultValue={['poland', 'usa', 'germany']}
          maxVisibleTags={2}
          multiValuesLabel="items"
          placeholder="Select countries"
        />,
      );

      expect(screen.getByText('3 items')).toBeInTheDocument();
    });
  });

  describe('Clearable', () => {
    it('shows clear button and clears selection', async () => {
      const user = userEvent.setup();
      const handleValueChange = vi.fn();
      const handleClear = vi.fn();

      render(
        <MultiSelect
          options={baseOptions}
          value={['poland']}
          onValueChange={handleValueChange}
          onClear={handleClear}
          clearable
          placeholder="Select countries"
        />,
      );

      const clearButton = screen.getByLabelText('Clear selection');
      await user.click(clearButton);

      expect(handleValueChange).toHaveBeenCalledWith([]);
      expect(handleClear).toHaveBeenCalledTimes(1);
    });
  });

  describe('Disabled state', () => {
    it('does not open when disabled', async () => {
      const user = userEvent.setup();

      render(<MultiSelect options={baseOptions} disabled placeholder="Select countries" />);

      await user.click(screen.getByRole('button', { name: /select countries/i }));

      await waitFor(() => {
        expect(screen.queryByText('Poland')).not.toBeInTheDocument();
      });
    });
  });

  describe('Composable mode', () => {
    it('renders composable structure with primitive trigger and options', () => {
      render(
        <MultiSelect.Root>
          <MultiSelect.Trigger asChild>
            <button>Select countries</button>
          </MultiSelect.Trigger>
          <MultiSelect.Content usePrimitive={false}>
            <MultiSelect.Item
              option={{ value: 'poland', label: 'Poland' }}
              isSelected
              isDisabled={false}
              onSelect={() => undefined}
            />
          </MultiSelect.Content>
        </MultiSelect.Root>,
      );

      expect(screen.getByText('Select countries')).toBeInTheDocument();
    });
  });
});

describe('MultiSelect Snapshots', () => {
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];
  const presets: Array<'border' | 'ghost'> = ['border', 'ghost'];

  sizes.forEach((size) => {
    describe(`Size: ${size}`, () => {
      presets.forEach((preset) => {
        it(`matches snapshot for ${preset} ${size}`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} with values`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              defaultValue={['poland', 'usa']}
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} disabled`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              disabled
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} danger`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              variant="danger"
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} clearable`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              defaultValue={['poland']}
              clearable
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });

        it(`matches snapshot for ${preset} ${size} hideArrow`, () => {
          const { container } = render(
            <MultiSelect
              options={baseOptions}
              size={size}
              preset={preset}
              hideArrow
              placeholder="Select countries"
            />,
          );
          expect(container.firstChild).toMatchSnapshot();
        });
      });
    });
  });

  describe('Sub-components snapshots', () => {
    it('matches snapshot with Root and Trigger', () => {
      const { container } = render(
        <MultiSelect.Root>
          <MultiSelect.Trigger asChild>
            <button>Select countries</button>
          </MultiSelect.Trigger>
        </MultiSelect.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with Group and Label', () => {
      const { container } = render(
        <MultiSelect.Root>
          <MultiSelect.Trigger asChild>
            <button>Select countries</button>
          </MultiSelect.Trigger>
          <MultiSelect.Content usePrimitive={false}>
            <MultiSelect.Group>
              <MultiSelect.Label>Group 1</MultiSelect.Label>
              <MultiSelect.Item
                option={{ value: 'option-1', label: 'Option 1' }}
                isSelected
                isDisabled={false}
                onSelect={() => undefined}
              />
            </MultiSelect.Group>
          </MultiSelect.Content>
        </MultiSelect.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with Separator', () => {
      const { container } = render(
        <MultiSelect.Root>
          <MultiSelect.Trigger asChild>
            <button>Select countries</button>
          </MultiSelect.Trigger>
          <MultiSelect.Content usePrimitive={false}>
            <MultiSelect.Group>
              <MultiSelect.Item
                option={{ value: 'option-1', label: 'Option 1' }}
                isSelected
                isDisabled={false}
                onSelect={() => undefined}
              />
            </MultiSelect.Group>
            <MultiSelect.Separator />
            <MultiSelect.Group>
              <MultiSelect.Item
                option={{ value: 'option-2', label: 'Option 2' }}
                isSelected={false}
                isDisabled={false}
                onSelect={() => undefined}
              />
            </MultiSelect.Group>
          </MultiSelect.Content>
        </MultiSelect.Root>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
