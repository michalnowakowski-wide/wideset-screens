import { type VariantProps } from 'class-variance-authority';
import {
  type ComponentType,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
} from 'react';

import { progressStepperIconVariants } from './ProgressStepper.variants';

export type ProgressStepperOrientation = 'horizontal' | 'vertical';

export type ProgressStepperStep = {
  title: string;
  caption?: string;
};

export type ProgressStepperProps = Omit<HTMLAttributes<HTMLOListElement>, 'children'> & {
  steps?: ProgressStepperStep[];
  activeStep?: number;
  errorSteps?: number[];
  orientation?: ProgressStepperOrientation;
  onStepChange?: (step: number) => void;
  allStepsClickable?: boolean;
  disabled?: boolean;
  children?: ReactNode;
};

export type ProgressStepperIconProps = Omit<HTMLAttributes<HTMLDivElement>, 'onClick'> & {
  step: number;
  orientation?: ProgressStepperOrientation;
  interactive?: boolean;
  onClick?: (step: number) => void;
} & VariantProps<typeof progressStepperIconVariants>;

export type ProgressStepperStepProps = Omit<HTMLAttributes<HTMLLIElement>, 'children' | 'onClick'> &
  Omit<ProgressStepperIconProps, 'interactive' | 'title' | 'orientation'> &
  ProgressStepperStep & {
    withLine?: boolean;
    orientation: ProgressStepperOrientation;
  };

export type ProgressStepperWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ProgressStepperProps> & RefAttributes<HTMLOListElement>
> & {
  Step: ComponentType<ProgressStepperStepProps>;
  Icon: ComponentType<ProgressStepperIconProps>;
};
