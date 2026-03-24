import { cva, VariantProps } from 'class-variance-authority';
import { HTMLAttributes } from 'react';
import { IconClose } from 'src/icons';
import SvgWarningRound from 'src/icons/WarningRound';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './button/Button';
import { IconButton } from './IconButton';

const toastVariants = cva(
  `shadow-static-interactive-elevation-medium flex h-12 w-full flex-1 items-center rounded-lg px-4 py-2`,
  {
    variants: {
      variant: {
        negative: 'bg-sentiment-background-inverse-negative text-sentiment-text-inverse-negative',
        neutral: 'bg-sentiment-background-inverse-neutral text-sentiment-text-inverse-neutral',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
);

const IconsMap = {
  negative: SvgWarningRound,
  neutral: null,
};

export type ToastProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  onDismiss?: () => void;
} & VariantProps<typeof toastVariants>;

const Toast = ({ className, variant, onDismiss, children, ...props }: ToastProps) => {
  const IconComponent = variant ? IconsMap[variant] : null;

  return (
    <div
      className={cn(toastVariants({ variant }), className)}
      role={variant == 'negative' ? 'alert' : 'status'}
      {...props}
    >
      {IconComponent && (
        <div className="pr-4">
          <IconComponent />
        </div>
      )}
      <div className="flex flex-1 items-center justify-between">{children}</div>
      <div className="ml-auto flex items-center justify-between">
        {onDismiss && (
          <IconButton
            Icon={IconClose}
            preset="ghost"
            variant="inverse"
            size="md"
            aria-label="Dismiss"
            onClick={onDismiss}
            className="ml-2"
          />
        )}
      </div>
    </div>
  );
};

export type ActionProps = ButtonProps;

const Action = ({
  preset = 'ghost',
  variant = 'inverse',
  size = 'md',
  children,
  ...props
}: ActionProps) => {
  return (
    <Button preset={preset} variant={variant} size={size} {...props}>
      {children}
    </Button>
  );
};

Toast.Action = Action;

export { Toast };
