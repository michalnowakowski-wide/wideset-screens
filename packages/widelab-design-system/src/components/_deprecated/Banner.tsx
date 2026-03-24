import { cva, VariantProps } from 'class-variance-authority';
import { createContext, HTMLAttributes, useContext } from 'react';
import { IconClose } from 'src/icons';
import SvgCheckCircle from 'src/icons/CheckCircle';
import SvgError from 'src/icons/Error';
import SvgInfo from 'src/icons/Info';
import { cn } from 'src/lib/utils';

import { Button, ButtonProps } from './button/Button';
import { IconButton } from './IconButton';

const bannerVariants = cva(`flex h-12 w-full flex-1 items-center gap-4 bg-gray-100 px-4 py-2`, {
  variants: {
    variant: {
      negative: '',
      notice: '',
      positive: '',
      info: '',
      neutral: '',
    },
    emphasis: {
      low: 'text-sentiment-emphasis-low',
      high: 'text-sentiment-emphasis-high',
    },
  },
  compoundVariants: [
    {
      variant: 'negative',
      emphasis: 'high',
      className: 'bg-sentiment-background-inverse-negative text-sentiment-text-inverse-negative',
    },
    {
      variant: 'notice',
      emphasis: 'high',
      className: 'bg-sentiment-background-inverse-notice text-dynamic-text-secondary-default',
    },
    {
      variant: 'positive',
      emphasis: 'high',
      className: 'bg-sentiment-background-inverse-positive text-sentiment-text-inverse-positive',
    },
    {
      variant: 'info',
      emphasis: 'high',
      className: 'bg-sentiment-background-inverse-info text-sentiment-text-inverse-info',
    },
    {
      variant: 'neutral',
      emphasis: 'high',
      className: 'bg-sentiment-background-inverse-neutral text-sentiment-text-inverse-neutral',
    },
    {
      variant: 'negative',
      emphasis: 'low',
      className: 'bg-sentiment-background-negative text-sentiment-text-negative',
    },
    {
      variant: 'notice',
      emphasis: 'low',
      className: 'bg-sentiment-background-notice text-sentiment-text-notice',
    },
    {
      variant: 'positive',
      emphasis: 'low',
      className: 'bg-sentiment-background-positive text-sentiment-text-positive',
    },
    {
      variant: 'info',
      emphasis: 'low',
      className: 'bg-sentiment-background-info text-sentiment-text-info',
    },
    {
      variant: 'neutral',
      emphasis: 'low',
      className: 'bg-sentiment-background-neutral text-sentiment-text-neutral',
    },
  ],
  defaultVariants: {
    variant: 'positive',
    emphasis: 'low',
  },
});

export const IconsMap = {
  negative: SvgError,
  notice: SvgError,
  positive: SvgCheckCircle,
  info: SvgInfo,
  neutral: '',
};

type BannerContextType = {
  emphasis?: VariantProps<typeof bannerVariants>['emphasis'];
  variant?: VariantProps<typeof bannerVariants>['variant'];
};

const BannerContext = createContext<BannerContextType>({});

export type BannerProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  onDismiss?: () => void;
} & VariantProps<typeof bannerVariants>;

const Banner = ({ className, variant, emphasis, onDismiss, children, ...props }: BannerProps) => {
  const IconComponent = variant ? IconsMap[variant] : null;

  return (
    <BannerContext.Provider value={{ emphasis, variant }}>
      <div
        className={cn(bannerVariants({ variant, emphasis }), className)}
        role={variant == 'negative' ? 'alert' : 'status'}
        {...props}
      >
        {IconComponent && <IconComponent />}
        <div className="flex flex-1 items-center justify-between">{children}</div>
        <div className="ml-auto flex items-center justify-between gap-1">
          {onDismiss && (
            <IconButton
              Icon={IconClose}
              preset="ghost"
              variant={
                emphasis === 'high' && variant === 'notice'
                  ? 'secondary'
                  : emphasis === 'high'
                    ? 'inverse'
                    : 'secondary'
              }
              size="md"
              aria-label="Dismiss"
              onClick={onDismiss}
            />
          )}
        </div>
      </div>
    </BannerContext.Provider>
  );
};

export type ActionProps = ButtonProps;

const Action = ({
  preset = 'ghost',
  variant: actionVariant,
  size = 'md',
  children,
  ...props
}: ActionProps) => {
  const { emphasis, variant: bannerVariant } = useContext(BannerContext);

  if (!actionVariant) {
    actionVariant =
      emphasis === 'high' && bannerVariant === 'notice'
        ? 'secondary'
        : emphasis === 'high'
          ? 'inverse'
          : 'secondary';
  }

  return (
    <Button preset={preset} variant={actionVariant} size={size} {...props}>
      {children}
    </Button>
  );
};

Banner.Action = Action;

export { Banner };
