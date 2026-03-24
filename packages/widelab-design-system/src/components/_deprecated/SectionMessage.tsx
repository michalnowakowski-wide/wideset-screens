import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { cn } from 'src/lib/utils';

import { IconsMap } from './Banner';
import { Button, ButtonProps } from './button/Button';

const defaultVariant = 'negative';

const sectionMessageVariants = cva(
  cn('rounded-container-small relative flex w-full border-l-2 p-4'),
  {
    variants: {
      variant: {
        negative: 'border-sentiment-border-negative bg-sentiment-background-negative',
        notice: 'border-sentiment-border-notice bg-sentiment-background-notice',
        positive: 'border-sentiment-border-positive bg-sentiment-background-positive',
        info: 'border-sentiment-border-info bg-sentiment-background-info',
      },
    },
    defaultVariants: {
      variant: defaultVariant,
    },
  },
);

type SectionMessageContextValue = {
  variant: VariantProps<typeof sectionMessageVariants>['variant'];
};

export const SectionMessageContext = React.createContext<SectionMessageContextValue>(
  {} as SectionMessageContextValue,
);

const TmpSectionMessage = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> &
    VariantProps<typeof sectionMessageVariants> & { withIcon?: boolean }
>(({ className, variant, children, withIcon = true, ...props }, ref) => {
  const IconComponent = IconsMap[variant || defaultVariant];

  return (
    <SectionMessageContext.Provider value={{ variant }}>
      <div
        ref={ref}
        role="alert"
        className={cn(sectionMessageVariants({ variant }), className, '')}
        {...props}
      >
        {withIcon && IconComponent && (
          <IconComponent className={cn(sectionMessageTitleVariants({ variant }), 'h-6 w-6')} />
        )}
        <div className="flex flex-col items-start gap-7 pl-3">{children}</div>
      </div>
    </SectionMessageContext.Provider>
  );
});
TmpSectionMessage.displayName = 'SectionMessage';
export type SectionMessageProps = React.ComponentProps<typeof TmpSectionMessage>;

// Title

const sectionMessageTitleVariants = cva('typography-label-strong-md', {
  variants: {
    variant: {
      negative: 'text-sentiment-text-negative',
      notice: 'text-sentiment-text-notice',
      positive: 'text-sentiment-text-positive',
      info: 'text-sentiment-text-info',
    },
  },
  defaultVariants: {
    variant: defaultVariant,
  },
});

const SectionMessageTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, children, ...props }, ref) => {
  const { variant } = React.useContext(SectionMessageContext);

  return (
    <div ref={ref} className={cn(sectionMessageTitleVariants({ variant }), className)} {...props}>
      {children}
    </div>
  );
});
SectionMessageTitle.displayName = 'SectionMessageTitle';

// Description

const SectionMessageDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('text-static-text-base typography-body-md', className)} {...props} />
));
SectionMessageDescription.displayName = 'SectionMessageDescription';

// Action

type SectionMessageActionProps = ButtonProps;

const SectionMessageAction = ({ children, ...props }: SectionMessageActionProps) => (
  <span className="before:bg-static-text-subtle flex items-center before:mx-2 before:block before:h-0.5 before:w-0.5 before:rounded-full before:content-[''] first:before:content-none">
    <Button variant="secondary" preset="link" size="sm" {...props}>
      {children}
    </Button>
  </span>
);

// ActionsContainer

type SectionMessageActionsContainerProps = {
  children: React.ReactNode;
};

const SectionMessageActionsContainer = ({ children }: SectionMessageActionsContainerProps) => (
  <div className="flex">{children}</div>
);

const SectionMessage: typeof TmpSectionMessage & {
  Title: typeof SectionMessageTitle;
  Description: typeof SectionMessageDescription;
  Action: typeof SectionMessageAction;
  ActionsContainer: typeof SectionMessageActionsContainer;
} = TmpSectionMessage as any; // eslint-disable-line

SectionMessage.Title = SectionMessageTitle;
SectionMessage.Description = SectionMessageDescription;
SectionMessage.Action = SectionMessageAction;
SectionMessage.ActionsContainer = SectionMessageActionsContainer;

export { SectionMessage };
