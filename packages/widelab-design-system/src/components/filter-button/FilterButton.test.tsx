import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { FilterButton, type FilterButtonProps } from './FilterButton';

type WrapperProps = {
  options: FilterButtonProps['options'];
};

const ControlledWrapper = ({ options }: WrapperProps) => {
  const [value, setValue] = useState<string[]>([]);
  return <FilterButton options={options} value={value} onChange={setValue} />;
};

describe('FilterButton', () => {
  const options: FilterButtonProps['options'] = [
    { label: 'Poland ❤', value: 'poland' },
    { label: 'USA', value: 'usa' },
    { label: 'Germany', value: 'germany' },
    { label: 'Canada', value: 'canada', disabled: true },
  ];

  describe('Basic rendering', () => {
    it('renders placeholder when empty', () => {
      render(<FilterButton options={options} defaultValue={[]} onChange={() => {}} />);
      expect(screen.getByText('Filter')).toBeInTheDocument();
    });

    it('renders with default label', () => {
      render(<FilterButton options={options} defaultValue={['poland']} onChange={() => {}} />);
      expect(screen.getByText('Filter')).toBeInTheDocument();
    });

    it('renders with custom placeholder', () => {
      render(
        <FilterButton
          options={options}
          defaultValue={[]}
          onChange={() => {}}
          placeholder="Select countries"
        />,
      );
      expect(screen.getByText('Select countries')).toBeInTheDocument();
    });

    it('renders with custom label', () => {
      render(
        <FilterButton
          options={options}
          defaultValue={['poland']}
          onChange={() => {}}
          label="Country"
        />,
      );
      expect(screen.getByText('Country')).toBeInTheDocument();
    });

    it('renders single selected value', () => {
      render(<FilterButton options={options} defaultValue={['poland']} onChange={() => {}} />);
      expect(screen.getByText('poland')).toBeInTheDocument();
    });

    it('renders multiple selected values with counter', () => {
      render(
        <FilterButton
          options={options}
          defaultValue={['poland', 'usa', 'germany']}
          onChange={() => {}}
        />,
      );
      expect(screen.getByText('poland, +2')).toBeInTheDocument();
    });
  });

  describe('Disabled state', () => {
    it('renders disabled button', () => {
      render(<FilterButton options={options} defaultValue={[]} onChange={() => {}} disabled />);
      const button = screen.getByRole('button');
      expect(button).toHaveClass('pointer-events-none');
    });
  });

  describe('Select logic', () => {
    it('calls onChange in uncontrolled mode', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(<FilterButton options={options} defaultValue={[]} onChange={onChange} />);

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByText('Poland ❤'));

      expect(onChange).toHaveBeenCalledWith(['poland']);
    });

    it('manages internal state when uncontrolled', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(<FilterButton options={options} defaultValue={['poland']} onChange={onChange} />);

      expect(screen.getByText('poland')).toBeInTheDocument();

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByText('USA'));

      expect(onChange).toHaveBeenCalledWith(['poland', 'usa']);
    });

    it('updates display when selecting options (controlled)', async () => {
      const user = userEvent.setup();
      render(<ControlledWrapper options={options} />);

      const trigger = screen.getByRole('button');
      await user.click(trigger);

      await user.click(screen.getByText('Poland ❤'));
      expect(screen.getByText('Filter')).toBeInTheDocument();
      expect(screen.getByText('poland')).toBeInTheDocument();

      await user.click(screen.getByText('USA'));
      expect(screen.getByText('poland, +1')).toBeInTheDocument();
    });

    it('calls onChange when selecting', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(<FilterButton options={options} defaultValue={[]} onChange={onChange} />);

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByText('Poland ❤'));

      expect(onChange).toHaveBeenCalledWith(['poland']);
    });

    it('calls onChange when deselecting', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(<FilterButton options={options} defaultValue={['poland']} onChange={onChange} />);

      await user.click(screen.getByRole('button'));
      await user.click(screen.getByText('Poland ❤'));

      expect(onChange).toHaveBeenCalledWith([]);
    });

    it('calls onChange when clicking reset', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(
        <FilterButton options={options} defaultValue={['poland', 'usa']} onChange={onChange} />,
      );

      const trigger = screen.getByRole('button');
      const closeIcon = trigger.querySelector('svg');
      expect(closeIcon).toBeInTheDocument();

      await user.click(closeIcon!);

      expect(onChange).toHaveBeenCalledWith([]);
    });
  });

  describe('Options with disabled items', () => {
    it('does not select disabled options', async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();

      render(<FilterButton options={options} defaultValue={[]} onChange={onChange} />);

      await user.click(screen.getByRole('button'));

      const canadaOption = screen.getByText('Canada');
      await user.click(canadaOption);

      // Should not have been called because Canada is disabled
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe('Custom className', () => {
    it('merges custom className with default classes', () => {
      render(
        <FilterButton
          options={options}
          defaultValue={[]}
          onChange={() => {}}
          className="custom-class"
        />,
      );
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });
});

// Snapshot Tests
describe('FilterButton Snapshots', () => {
  const options: FilterButtonProps['options'] = [
    { label: 'Option 1', value: 'option1' },
    { label: 'Option 2', value: 'option2' },
  ];

  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];

  describe('Empty state', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for size ${size}`, () => {
        const { container } = render(
          <FilterButton options={options} defaultValue={[]} onChange={() => {}} size={size} />,
        );
        expect(container.firstChild).toMatchSnapshot();
      });

      it(`matches snapshot for size ${size} disabled`, () => {
        const { container } = render(
          <FilterButton
            options={options}
            defaultValue={[]}
            onChange={() => {}}
            size={size}
            disabled
          />,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Selected state', () => {
    sizes.forEach((size) => {
      it(`matches snapshot for size ${size} with single selection`, () => {
        const { container } = render(
          <FilterButton
            options={options}
            defaultValue={['option1']}
            onChange={() => {}}
            size={size}
          />,
        );
        expect(container.firstChild).toMatchSnapshot();
      });

      it(`matches snapshot for size ${size} with multiple selections`, () => {
        const { container } = render(
          <FilterButton
            options={options}
            defaultValue={['option1', 'option2']}
            onChange={() => {}}
            size={size}
          />,
        );
        expect(container.firstChild).toMatchSnapshot();
      });
    });
  });

  describe('Custom props', () => {
    it('matches snapshot with custom placeholder', () => {
      const { container } = render(
        <FilterButton
          options={options}
          defaultValue={[]}
          onChange={() => {}}
          placeholder="Select items"
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with custom label', () => {
      const { container } = render(
        <FilterButton
          options={options}
          defaultValue={['option1']}
          onChange={() => {}}
          label="Items"
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
