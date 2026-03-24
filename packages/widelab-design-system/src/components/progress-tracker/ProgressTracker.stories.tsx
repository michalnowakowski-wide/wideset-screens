import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { ProgressTracker, ProgressTrackerStep } from './ProgressTracker';
import { ProgressTrackerProps } from './ProgressTracker.types';

const meta = {
  title: 'Components/ProgressTracker',
  tags: ['autodocs'],
  component: ProgressTracker,
  argTypes: {
    activeStep: {
      description:
        'Number of completed steps. Determines the status of the active step and the steps before it.',
    },
    interactive: {
      description: 'Enables clickable steps. When enabled, the step will be rendered as a button.',
    },
    onStepClick: {
      description: 'Callback fired when a step is clicked.',
    },
    steps: {
      description:
        'Defines the steps and their statuses and tooltips. Step status in steps array overrides the status of the step in the component.',
    },
    children: {
      description: 'Defines the steps as children of the component.',
    },
  },
} satisfies Meta<typeof ProgressTracker>;

export default meta;

type Story = StoryObj<typeof meta>;

const baseSteps: NonNullable<ProgressTrackerProps['steps']> = [
  { tooltip: { children: 'Step 1' } },
  { tooltip: { children: 'Step 2' } },
  { tooltip: { children: 'Step 3' } },
  { tooltip: { children: 'Step 4' } },
  { tooltip: { children: 'Step 5' } },
];

export const Default: Story = {
  render: (args) => (
    <div className="w-full">
      <ProgressTracker {...args} />
    </div>
  ),
  args: {
    steps: baseSteps,
    activeStep: 2,
  },
};

export const AllCompleted: Story = {
  render: (args) => (
    <div className="w-full">
      <ProgressTracker {...args} />
    </div>
  ),
  args: {
    steps: baseSteps,
    activeStep: 5,
  },
};

export const WithoutTooltips: Story = {
  render: (args) => (
    <div className="w-full">
      <ProgressTracker {...args} />
    </div>
  ),
  args: {
    steps: [
      { status: 'completed' },
      { status: 'error' },
      { status: 'active' },
      { status: 'error' },
    ],
    activeStep: 1,
  },
};

const InteractiveComponent = (args: ProgressTrackerProps) => {
  const [activeStep, setActiveStep] = useState(1);
  return (
    <div className="w-full">
      <ProgressTracker
        {...args}
        activeStep={activeStep}
        interactive
        onStepClick={(stepIndex) => setActiveStep(stepIndex)}
      />
    </div>
  );
};

export const Interactive: Story = {
  render: InteractiveComponent,
  args: {
    steps: baseSteps,
  },
};

const ComposedInteractiveComponent = (args: ProgressTrackerProps) => {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="w-full">
      <ProgressTracker
        interactive
        {...args}
        activeStep={activeStep}
        onStepClick={(stepIndex) => setActiveStep(stepIndex)}
      >
        <ProgressTrackerStep status="completed" tooltip={{ children: 'Step 1' }} />
        <ProgressTrackerStep status="completed" tooltip={{ children: 'Step 2' }} />
        <ProgressTrackerStep status="active" tooltip={{ children: 'Step 3' }} />
        <ProgressTrackerStep status="error" tooltip={{ children: 'Step 4' }} />
        <ProgressTrackerStep status="incompleted" tooltip={{ children: 'Step 5' }} />
      </ProgressTracker>
    </div>
  );
};
export const ComposedInteractive: Story = {
  render: ComposedInteractiveComponent,
  args: {
    steps: baseSteps,
  },
};
