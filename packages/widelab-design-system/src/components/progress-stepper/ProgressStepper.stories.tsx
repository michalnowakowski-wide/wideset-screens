import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Button } from '../button/Button';
import { ProgressStepper } from './ProgressStepper';
import { ProgressStepperProps } from './ProgressStepper.types';

const orientations: ProgressStepperProps['orientation'][] = ['horizontal', 'vertical'];

const meta = {
  title: 'Components/ProgressStepper',
  tags: ['autodocs'],
  component: ProgressStepper,
  args: {
    errorSteps: [],
  },
  argTypes: {
    orientation: {
      control: 'radio',
      description: 'Layout orientation.',
      options: orientations,
      table: {
        type: { summary: '"horizontal" | "vertical"' },
        defaultValue: { summary: 'horizontal' },
      },
    },
    steps: {
      control: false,
      table: {
        disable: true,
      },
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes to apply on container.',
      table: {
        type: { summary: 'string' },
      },
    },
    allStepsClickable: {
      control: 'boolean',
      description: 'When true, enables click on future steps.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    activeStep: {
      control: { type: 'number', min: 1, step: 1 },
      description: 'Active step, also default starting step.',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '1' },
      },
    },
    errorSteps: {
      control: 'object',
      description: 'Array of integer step numbers that should display an error state.',
      table: { type: { summary: 'number[]' }, defaultValue: { summary: '[]' } },
    },
    onStepChange: {
      action: 'step changed',
      table: { category: 'Events' },
      description: 'Called when a step is clicked.',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the progress stepper is disabled',
    },
    children: {
      control: false,
      table: { disable: true },
    },
  },
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
  },
} satisfies Meta<typeof ProgressStepper>;

export default meta;
type Story = StoryObj<typeof meta>;

const steps: ProgressStepperProps['steps'] = [
  {
    title: 'Title 1',
    caption: 'Caption',
  },
  {
    title: 'Title 2',
    caption: 'Caption',
  },
  {
    title: 'Title 3',
    caption: 'Caption',
  },
  {
    title: 'Title 4',
    caption: 'Caption',
  },
];

const allStepsClickableAlert = (
  <div className="typography-body-sm text-static-text-subtle mb-4">
    This story has all steps clickable
  </div>
);

const DefaultRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(3);

  return <ProgressStepper steps={steps} {...args} activeStep={step} onStepChange={setStep} />;
};

export const Default: Story = {
  render: DefaultRender,
};

const DefaultWithEnabledFutureStepsRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(1);

  return (
    <div>
      {allStepsClickableAlert}
      <ProgressStepper
        steps={steps}
        allStepsClickable
        {...args}
        activeStep={step}
        onStepChange={setStep}
      />
    </div>
  );
};

export const DefaultWithEnabledFutureSteps: Story = {
  render: DefaultWithEnabledFutureStepsRender,
};

export const WithoutCaptions: Story = {
  render: (args) => (
    <ProgressStepper steps={steps.map((s) => ({ title: s.title }))} activeStep={2} {...args} />
  ),
};

export const WithErrorSteps: Story = {
  render: (args) => <ProgressStepper steps={steps} {...args} errorSteps={[1, 4]} />,
};

export const Uncontrolled: Story = {
  render: (args) => {
    const onChange = (step: number) => {
      console.log('current step', step);
    };
    return (
      <div>
        {allStepsClickableAlert}
        <ProgressStepper steps={steps} onStepChange={onChange} allStepsClickable {...args} />
      </div>
    );
  },
};

export const Controlled = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(2);

  return (
    <div>
      <ProgressStepper steps={steps} activeStep={step} onStepChange={setStep} {...args} />
      <div className="mt-10 flex justify-between">
        <Button disabled={step === 1} onClick={() => setStep(step - 1)}>
          Prev step
        </Button>
        <Button disabled={step === steps.length} onClick={() => setStep(step + 1)}>
          Next step
        </Button>
      </div>
    </div>
  );
};

export const Composition: Story = {
  render: (args) => (
    <ProgressStepper {...args}>
      <ProgressStepper.Step
        step={1}
        title="Title 1"
        orientation="horizontal"
        withLine
        status="completed"
      />
      <ProgressStepper.Step
        step={2}
        title="Title 2"
        orientation="horizontal"
        withLine
        status="active"
      />
      <ProgressStepper.Step
        step={3}
        title="Title 3"
        orientation="horizontal"
        withLine
        status="incompleted"
      />
      <ProgressStepper.Step step={4} title="Title 4" orientation="horizontal" status="error" />
    </ProgressStepper>
  ),
};

const VerticalRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(3);

  return (
    <ProgressStepper
      orientation="vertical"
      steps={steps}
      {...args}
      activeStep={step}
      onStepChange={setStep}
    />
  );
};

export const Vertical: Story = {
  render: VerticalRender,
};

const VerticalWithEnabledFutureStepsRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(2);

  return (
    <div>
      {allStepsClickableAlert}
      <ProgressStepper
        orientation="vertical"
        steps={steps}
        allStepsClickable
        {...args}
        activeStep={step}
        onStepChange={setStep}
      />
    </div>
  );
};

export const VerticalWithEnabledFutureSteps: Story = {
  render: VerticalWithEnabledFutureStepsRender,
};

const VerticalWithErrorRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(2);

  return (
    <div>
      {allStepsClickableAlert}
      <ProgressStepper
        orientation="vertical"
        steps={steps}
        allStepsClickable
        {...args}
        errorSteps={[1]}
        activeStep={step}
        onStepChange={setStep}
      />
    </div>
  );
};

export const VerticalWithError: Story = {
  render: VerticalWithErrorRender,
};

const VerticalWithErrorAndEnabledFutureStepsRender = (args: ProgressStepperProps) => {
  const [step, setStep] = useState(2);

  return (
    <div>
      {allStepsClickableAlert}
      <ProgressStepper
        orientation="vertical"
        steps={steps}
        allStepsClickable
        {...args}
        activeStep={step}
        onStepChange={setStep}
        errorSteps={[1]}
      />
    </div>
  );
};

export const VerticalWithErrorAndEnabledFutureSteps: Story = {
  render: VerticalWithErrorAndEnabledFutureStepsRender,
};

export const CompositionWithChildren: Story = {
  render: (args) => (
    <ProgressStepper {...args}>
      <ProgressStepper.Step
        step={1}
        title="Title 1"
        orientation="horizontal"
        status="completed"
        withLine
      />
      <ProgressStepper.Step
        step={2}
        title="Title 2"
        orientation="horizontal"
        status="active"
        withLine
      />
      <ProgressStepper.Step
        step={3}
        title="Title 3"
        orientation="horizontal"
        status="incompleted"
        withLine
      />
      <ProgressStepper.Step step={4} title="Title 4" orientation="horizontal" status="error" />
    </ProgressStepper>
  ),
};
