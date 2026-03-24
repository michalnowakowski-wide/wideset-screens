import { cva, VariantProps } from 'class-variance-authority';
import React from 'react';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './button/Button';
import { IconButton, IconButtonProps } from './IconButton';

export const textInputVariants = cva(
  `text-static-text-primary rounded-control-large border-dynamic-border-secondary-default bg-static-background-base wds-input-focus-within placeholder:text-static-text-subtle hover:border-dynamic-border-secondary-hover relative flex w-full max-w-full items-center overflow-hidden border`,
  {
    variants: {
      size: {
        sm: 'typography-label-sm h-8',
        md: 'typography-label-sm h-9',
        lg: 'typography-label-md h-10',
      },
      hasError: {
        true: 'border-dynamic-border-danger-elevated-default focus-within:outline-dynamic-border-danger-elevated-default hover:border-dynamic-border-danger-elevated-default',
      },
      disabled: {
        true: `text-action-fill-primary-on-disabled placeholder:text-action-fill-primary-on-disabled border-dynamic-border-secondary-disabled bg-static-background-strong pointer-events-none`,
      },
      preset: {
        border: '',
        ghost: 'border-transparent',
      },
    },
    defaultVariants: {
      size: 'md',
      preset: 'border',
    },
  },
);

const childrenVariants = cva('flex h-full shrink-0 items-center justify-center', {
  variants: {
    size: {
      sm: '',
      md: '',
      lg: '',
    },
    contained: {
      true: 'border-dynamic-border-secondary-default',
      false: '',
    },
    position: {
      prefix: '',
      suffix: '',
    },
    compact: {
      true: 'px-0.5',
      false: '',
    },
  },
  compoundVariants: [
    // contained: true, compact: false
    {
      size: 'sm',
      contained: true,
      compact: false,
      position: 'prefix',
      className: 'border-r px-3',
    },
    {
      size: 'md',
      contained: true,
      compact: false,
      position: 'prefix',
      className: 'border-r px-3',
    },
    {
      size: 'lg',
      contained: true,
      compact: false,
      position: 'prefix',
      className: 'border-r px-4',
    },
    {
      size: 'sm',
      contained: true,
      compact: false,
      position: 'suffix',
      className: 'border-l px-3',
    },
    {
      size: 'md',
      contained: true,
      compact: false,
      position: 'suffix',
      className: 'border-l px-3',
    },
    {
      size: 'lg',
      contained: true,
      compact: false,
      position: 'suffix',
      className: 'border-l px-4',
    },

    // contained: false, compact: false
    {
      size: 'sm',
      contained: false,
      compact: false,
      position: 'prefix',
      className: 'pl-3',
    },
    {
      size: 'md',
      contained: false,
      compact: false,
      position: 'prefix',
      className: 'pl-3',
    },
    {
      size: 'lg',
      contained: false,
      compact: false,
      position: 'prefix',
      className: 'pl-4',
    },
    {
      size: 'sm',
      contained: false,
      compact: false,
      position: 'suffix',
      className: 'pr-3',
    },
    {
      size: 'md',
      contained: false,
      compact: false,
      position: 'suffix',
      className: 'pr-3',
    },
    {
      size: 'lg',
      contained: false,
      compact: false,
      position: 'suffix',
      className: 'pr-4',
    },

    // contained: false, compact: true
    {
      size: 'sm',
      contained: false,
      compact: true,
      position: 'prefix',
      className: '-mr-2 pl-0.5',
    },
    {
      size: 'md',
      contained: false,
      compact: true,
      position: 'prefix',
      className: '-mr-2 pl-0.5',
    },
    {
      size: 'lg',
      contained: false,
      compact: true,
      position: 'prefix',
      className: '-mr-2 pl-1',
    },
    {
      size: 'sm',
      contained: false,
      compact: true,
      position: 'suffix',
      className: '-ml-2 pr-0.5',
    },
    {
      size: 'md',
      contained: false,
      compact: true,
      position: 'suffix',
      className: '-ml-2 pr-0.5',
    },
    {
      size: 'lg',
      contained: false,
      compact: true,
      position: 'suffix',
      className: '-ml-2 pr-1',
    },

    // contained: true, compact: true
    {
      size: 'sm',
      contained: true,
      compact: true,
      position: 'prefix',
      className: 'border-r px-0.5',
    },
    {
      size: 'md',
      contained: true,
      compact: true,
      position: 'prefix',
      className: 'border-r px-0.5',
    },
    {
      size: 'lg',
      contained: true,
      compact: true,
      position: 'prefix',
      className: 'border-r px-1',
    },
    {
      size: 'sm',
      contained: true,
      compact: true,
      position: 'suffix',
      className: 'border-l px-0.5',
    },
    {
      size: 'md',
      contained: true,
      compact: true,
      position: 'suffix',
      className: 'border-l px-0.5',
    },
    {
      size: 'lg',
      contained: true,
      compact: true,
      position: 'suffix',
      className: 'border-l px-1',
    },
  ],
  defaultVariants: {
    size: 'md',
    compact: false,
    contained: false,
    position: 'suffix',
  },
});

type TextInputContextValue = TextInputProps & {
  inputRef: React.RefObject<HTMLInputElement | null>;
};

type TextInputWithSubComponents = React.ForwardRefExoticComponent<
  React.PropsWithoutRef<TextInputProps> & React.RefAttributes<HTMLInputElement>
> & {
  Prefix: typeof Prefix;
  Suffix: typeof Suffix;
  variants: typeof textInputVariants;
  Input: typeof Input;
  IconButton: typeof TextInputIconButton;
  Button: typeof TextInputButton;
  Icon: typeof TextInputIcon;
};

export const TextInputContext = React.createContext<TextInputContextValue>({
  inputRef: { current: null },
});

export type TextInputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  size?: VariantProps<typeof textInputVariants>['size'];
  disabled?: VariantProps<typeof textInputVariants>['disabled'];
  preset?: VariantProps<typeof textInputVariants>['preset'];
  className?: string;
  hasError?: boolean;
  children?: React.ReactNode;
};

const TextInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ size, hasError, disabled, children, className, preset, ...props }: TextInputProps, ref) => {
    const inputRef = React.useRef<HTMLInputElement>(null);

    return (
      <TextInputContext.Provider value={{ size, hasError, className, inputRef }}>
        <div
          className={cn(textInputVariants({ size, disabled, hasError, preset }), className)}
          ref={ref}
        >
          {children || <Input {...props} disabled={disabled} />}
        </div>
      </TextInputContext.Provider>
    );
  },
) as TextInputWithSubComponents;

TextInput.displayName = 'TextInput';

type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  className?: string;
};

const inputVariants = cva(
  'placeholder:text-static-text-subtle h-full w-full appearance-none bg-transparent px-2 text-inherit outline-hidden',
  {
    variants: {
      size: {
        sm: 'px-3',
        md: 'px-3',
        lg: 'px-4',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

const Input = ({ className, ...props }: InputProps) => {
  const { inputRef, size } = React.useContext(TextInputContext);
  return (
    <input
      ref={inputRef}
      type="text"
      {...props}
      className={cn(inputVariants({ size }), className)}
    />
  );
};

Input.displayName = 'Input';

const Prefix = ({
  className,
  children,
  contained,
  compact,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof childrenVariants>) => {
  const { inputRef, size } = React.useContext(TextInputContext);

  const handleClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      {...props}
      role="none"
      onClick={handleClick}
      className={cn(childrenVariants({ size, contained, position: 'prefix', compact }), className)}
    >
      {children}
    </div>
  );
};

const Suffix = ({
  className,
  children,
  contained,
  compact,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof childrenVariants>) => {
  const { inputRef, size } = React.useContext(TextInputContext);

  const handleClick = () => {
    inputRef.current?.focus();
  };

  return (
    <div
      {...props}
      role="none"
      onClick={handleClick}
      className={cn(childrenVariants({ size, contained, position: 'suffix', compact }), className)}
    >
      {children}
    </div>
  );
};

const TextInputIconButton = ({ onClick, className, ...props }: IconButtonProps) => {
  const { size } = React.useContext(TextInputContext);
  return (
    <IconButton
      tabIndex={-1}
      preset="ghost"
      variant="secondary"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      className={className}
      {...props}
      size={size === 'lg' ? 'md' : 'sm'}
    />
  );
};

const TextInputButton = ({ onClick, className, ...props }: ButtonProps) => {
  const { size } = React.useContext(TextInputContext);
  return (
    <Button
      tabIndex={-1}
      preset="ghost"
      variant="secondary"
      onClick={(event) => {
        event.stopPropagation();
        onClick?.(event);
      }}
      className={className}
      {...props}
      size={size === 'lg' ? 'md' : 'sm'}
    />
  );
};

type TextInputIconProps = {
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  className?: string;
};

const TextInputIcon = ({ Icon, className }: TextInputIconProps) => {
  const { size } = React.useContext(TextInputContext);
  return <Icon className={cn(size === 'lg' ? 'size-5' : 'size-4', className)} />;
};

TextInput.variants = textInputVariants;
TextInput.Prefix = Prefix;
TextInput.Suffix = Suffix;
TextInput.Input = Input;
TextInput.IconButton = TextInputIconButton;
TextInput.Button = TextInputButton;
TextInput.Icon = TextInputIcon;

export { TextInput };
