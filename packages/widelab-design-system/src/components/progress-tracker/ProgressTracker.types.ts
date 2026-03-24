import { VariantProps } from 'class-variance-authority';
import {
  type ComponentType,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type PropsWithoutRef,
  type ReactNode,
  type RefAttributes,
} from 'react';

import { type TooltipContentProps } from '../tooltip/Tooltip.types';
import { progressTrackerStepVariants } from './ProgressTracker.variants';

type ProgressTrackerStepStatus = VariantProps<typeof progressTrackerStepVariants>['status'];

export interface ProgressTrackerStep {
  status?: ProgressTrackerStepStatus;
  tooltip?: TooltipContentProps;
}

export type ProgressTrackerStepProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'onClick'
> &
  ProgressTrackerStep & {
    stepIndex?: number;
  };

export type ProgressTrackerProps = HTMLAttributes<HTMLDivElement> & {
  steps?: ProgressTrackerStep[];
  children?: ReactNode;
  activeStep?: number;
  interactive?: boolean;
  onStepClick?: (stepIndex: number) => void;
};

export type ProgressTrackerContextValue = {
  activeStep: number;
  interactive: boolean;
  onStepClick?: (stepIndex: number) => void;
};

export type ProgressTrackerWithSubComponents = ForwardRefExoticComponent<
  PropsWithoutRef<ProgressTrackerProps> & RefAttributes<HTMLDivElement>
> & {
  Step: ComponentType<ProgressTrackerStepProps>;
};
