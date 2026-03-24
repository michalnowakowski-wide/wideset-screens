import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { IconCalendar, IconCopy, IconSearch } from 'src/icons';
import { describe, expect, it, vi } from 'vitest';

import { TextInput } from './TextInput';

describe('TextInput', () => {
  describe('Basic rendering', () => {
    it('should render a text input element by default', () => {
      render(<TextInput placeholder="Enter text" />);
      const input = screen.getByPlaceholderText('Enter text');
      expect(input).toBeInTheDocument();
      expect(input.tagName).toBe('INPUT');
      expect(input).toHaveAttribute('type', 'text');
    });

    it('should apply custom className', () => {
      const { container } = render(<TextInput className="custom-class" placeholder="Input" />);
      const textInput = container.querySelector('.custom-class');
      expect(textInput).toBeInTheDocument();
    });
  });

  describe('Disabled state', () => {
    it('should set data-disabled attribute when disabled', () => {
      const { container } = render(<TextInput disabled placeholder="Disabled" />);
      const textInput = container.firstChild as HTMLElement;
      expect(textInput).toHaveAttribute('data-disabled', 'true');
    });

    it('should not be editable when disabled', async () => {
      const user = userEvent.setup();
      render(<TextInput disabled placeholder="Disabled" defaultValue="test" />);
      const input = screen.getByPlaceholderText('Disabled') as HTMLInputElement;
      await user.type(input, 'new text');
      expect(input.value).toBe('test');
    });
  });

  describe('Event handlers', () => {
    it('should call onChange when input value changes', async () => {
      const handleChange = vi.fn();
      const user = userEvent.setup();
      render(<TextInput onChange={handleChange} placeholder="Input" />);
      const input = screen.getByPlaceholderText('Input');
      await user.type(input, 'test');
      expect(handleChange).toHaveBeenCalled();
    });

    it('should call onFocus when input is focused', async () => {
      const handleFocus = vi.fn();
      const user = userEvent.setup();
      render(<TextInput onFocus={handleFocus} placeholder="Input" />);
      const input = screen.getByPlaceholderText('Input');
      await user.click(input);
      expect(handleFocus).toHaveBeenCalled();
    });
  });

  describe('Ref forwarding', () => {
    it('should forward ref to container div', () => {
      const ref = vi.fn();
      const { container } = render(<TextInput ref={ref} placeholder="Input" />);
      const textInput = container.firstChild as HTMLElement;
      expect(ref).toHaveBeenCalledWith(textInput);
    });
  });

  describe('HTML attributes', () => {
    it('should pass through HTML and data attributes to input', () => {
      render(
        <TextInput
          placeholder="Input"
          data-testid="custom-input"
          aria-label="Custom input"
          name="test-input"
        />,
      );
      const input = screen.getByPlaceholderText('Input');
      expect(input).toHaveAttribute('name', 'test-input');
      expect(input).toHaveAttribute('data-testid', 'custom-input');
    });
  });

  describe('Allow clear', () => {
    it('does not show clear button without clearable', () => {
      render(<TextInput defaultValue="some text" placeholder="Input" />);
      expect(screen.queryByLabelText('Clear')).not.toBeInTheDocument();
    });

    it('does not show clear button when input has no value', () => {
      render(<TextInput clearable placeholder="Input" />);
      expect(screen.queryByLabelText('Clear')).not.toBeInTheDocument();
    });

    it('shows clear button when input has value and clearable is true', () => {
      render(<TextInput clearable defaultValue="some text" placeholder="Input" />);
      expect(screen.getByLabelText('Clear')).toBeInTheDocument();
    });

    it('calls onClear when clear button is clicked', async () => {
      const user = userEvent.setup();
      const handleClear = vi.fn();
      render(
        <TextInput clearable defaultValue="some text" onClear={handleClear} placeholder="Input" />,
      );

      const clearButton = screen.getByLabelText('Clear');
      await user.click(clearButton);

      expect(handleClear).toHaveBeenCalledTimes(1);
    });

    it('does not show clear button when disabled', () => {
      render(<TextInput clearable defaultValue="some text" disabled placeholder="Input" />);
      expect(screen.queryByLabelText('Clear')).not.toBeInTheDocument();
    });

    it('can be cleared in controlled mode', async () => {
      const user = userEvent.setup();
      const handleChange = vi.fn();
      const { rerender } = render(
        <TextInput clearable placeholder="Input" value="some text" onChange={handleChange} />,
      );

      const clearButton = screen.getByLabelText('Clear');
      await user.click(clearButton);

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith(
        expect.objectContaining({ target: expect.objectContaining({ value: '' }) }),
      );

      rerender(<TextInput clearable placeholder="Input" value="" onChange={handleChange} />);

      expect(screen.queryByLabelText('Clear')).not.toBeInTheDocument();
    });

    it('can be cleared in uncontrolled mode', async () => {
      const user = userEvent.setup();
      render(<TextInput clearable defaultValue="some text" placeholder="Input" />);

      const clearButton = screen.getByLabelText('Clear');
      await user.click(clearButton);

      await waitFor(() => {
        const input = screen.getByPlaceholderText('Input') as HTMLInputElement;
        expect(input.value).toBe('');
      });
    });

    it('focuses input after clear button is clicked', async () => {
      const user = userEvent.setup();
      render(<TextInput clearable defaultValue="some text" placeholder="Input" />);

      const clearButton = screen.getByLabelText('Clear');
      await user.click(clearButton);

      const input = screen.getByPlaceholderText('Input');
      expect(document.activeElement).toBe(input);
    });
  });

  describe('TextInput.Input', () => {
    it('should render input when using TextInput.Input', () => {
      render(
        <TextInput>
          <TextInput.Input placeholder="Custom input" />
        </TextInput>,
      );
      const input = screen.getByPlaceholderText('Custom input');
      expect(input).toBeInTheDocument();
    });

    it('should apply custom className to TextInput.Input', () => {
      render(
        <TextInput>
          <TextInput.Input className="custom-input-class" placeholder="Input" />
        </TextInput>,
      );
      const input = screen.getByPlaceholderText('Input');
      expect(input).toHaveClass('custom-input-class');
    });
  });

  describe('TextInput.Prefix', () => {
    it('should render prefix', () => {
      render(
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      expect(screen.getByText('$')).toBeInTheDocument();
    });

    it('should focus input when prefix is clicked', async () => {
      const user = userEvent.setup();
      render(
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      const prefix = screen.getByText('$');
      const input = screen.getByPlaceholderText('Input');
      await user.click(prefix);
      expect(input).toHaveFocus();
    });
  });

  describe('TextInput.Suffix', () => {
    it('should render suffix', () => {
      render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>,
      );
      expect(screen.getByText('.com')).toBeInTheDocument();
    });

    it('should focus input when suffix is clicked', async () => {
      const user = userEvent.setup();
      render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>,
      );
      const suffix = screen.getByText('.com');
      const input = screen.getByPlaceholderText('Input');
      await user.click(suffix);
      expect(input).toHaveFocus();
    });
  });

  describe('TextInput.Icon', () => {
    it('should render icon', () => {
      render(
        <TextInput>
          <TextInput.Prefix>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      const svg = document.querySelector('svg');
      expect(svg).toBeInTheDocument();
    });
  });

  describe('TextInput.IconButton', () => {
    it('should render icon button', () => {
      const handleClick = vi.fn();
      render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix>
            <TextInput.IconButton icon={IconCopy} onClick={handleClick} />
          </TextInput.Suffix>
        </TextInput>,
      );
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
    });

    it('should call onClick when icon button is clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix>
            <TextInput.IconButton icon={IconCopy} onClick={handleClick} />
          </TextInput.Suffix>
        </TextInput>,
      );
      const button = screen.getByRole('button');
      await user.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('TextInput.Button', () => {
    it('should render button', () => {
      render(
        <TextInput>
          <TextInput.Prefix>
            <TextInput.Button>Action</TextInput.Button>
          </TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      const button = screen.getByRole('button', { name: 'Action' });
      expect(button).toBeInTheDocument();
    });

    it('should call onClick when button is clicked', async () => {
      const handleClick = vi.fn();
      const user = userEvent.setup();
      render(
        <TextInput>
          <TextInput.Prefix>
            <TextInput.Button onClick={handleClick}>Action</TextInput.Button>
          </TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      const button = screen.getByRole('button', { name: 'Action' });
      await user.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('With sub-components', () => {
    it('should render with prefix and suffix', () => {
      render(
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Amount" />
          <TextInput.Suffix>USD</TextInput.Suffix>
        </TextInput>,
      );
      expect(screen.getByText('$')).toBeInTheDocument();
      expect(screen.getByText('USD')).toBeInTheDocument();
      expect(screen.getByPlaceholderText('Amount')).toBeInTheDocument();
    });
  });
});

// Snapshot Tests
describe('TextInput Snapshots', () => {
  const variants: Array<'primary' | 'danger'> = ['primary', 'danger'];
  const presets: Array<'border' | 'ghost'> = ['border', 'ghost'];
  const sizes: Array<'sm' | 'md' | 'lg'> = ['sm', 'md', 'lg'];

  variants.forEach((variant) => {
    describe(`Variant: ${variant}`, () => {
      presets.forEach((preset) => {
        describe(`Preset: ${preset}`, () => {
          sizes.forEach((size) => {
            it(`matches snapshot for ${preset} ${size}`, () => {
              const { container } = render(
                <TextInput variant={variant} preset={preset} size={size} placeholder="Input" />,
              );
              expect(container.firstChild).toMatchSnapshot();
            });

            it(`matches snapshot for ${preset} ${size} disabled`, () => {
              const { container } = render(
                <TextInput
                  variant={variant}
                  preset={preset}
                  size={size}
                  disabled
                  placeholder="Input"
                />,
              );
              expect(container.firstChild).toMatchSnapshot();
            });

            it(`matches snapshot for ${preset} ${size} with clearable`, () => {
              const { container } = render(
                <TextInput
                  variant={variant}
                  preset={preset}
                  size={size}
                  clearable
                  defaultValue="some text"
                  placeholder="Input"
                />,
              );
              expect(container.firstChild).toMatchSnapshot();
            });
          });
        });
      });
    });
  });

  describe('With sub-components', () => {
    it('matches snapshot with prefix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Amount" />
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with suffix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Input placeholder="Website" />
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with prefix and suffix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Prefix>$</TextInput.Prefix>
          <TextInput.Input placeholder="Amount" />
          <TextInput.Suffix>USD</TextInput.Suffix>
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with inner prefix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Search" />
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with inner suffix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Input placeholder="Date" />
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconCalendar} />
          </TextInput.Suffix>
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with icon button', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix>
            <TextInput.IconButton icon={IconCopy} onClick={vi.fn()} />
          </TextInput.Suffix>
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with button', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Prefix>
            <TextInput.Button>Action</TextInput.Button>
          </TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with prefix and inner prefix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Prefix>https://</TextInput.Prefix>
          <TextInput.Prefix inner>
            <TextInput.Icon Icon={IconSearch} />
          </TextInput.Prefix>
          <TextInput.Input placeholder="Input" />
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it('matches snapshot with suffix and inner suffix', () => {
      const { container } = render(
        <TextInput>
          <TextInput.Input placeholder="Input" />
          <TextInput.Suffix inner>
            <TextInput.Icon Icon={IconCopy} />
          </TextInput.Suffix>
          <TextInput.Suffix>.com</TextInput.Suffix>
        </TextInput>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});
