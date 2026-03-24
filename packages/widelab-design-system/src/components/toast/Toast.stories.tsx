import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button/Button';
import { Toast } from './Toast';
import { ToastProvider, useToast } from './Toast.context';
import { ToastProps } from './Toast.types';

const statuses: ToastProps['status'][] = ['neutral', 'info', 'success', 'error'];
const variants: ToastProps['variant'][] = ['basic', 'expanded'];

const getFooterLabel = (duration: number) =>
  `Closing in ${Math.max(1, Math.ceil((duration ?? 0) / 1000))} seconds`;

const meta = {
  title: 'Components/Toast',
  tags: ['autodocs'],
  component: Toast,
  argTypes: {
    status: {
      control: 'select',
      options: statuses,
      description: 'The visual style status of the toast.',
      table: {
        type: { summary: 'error | success | info | neutral' },
        defaultValue: { summary: 'neutral' },
      },
    },
    variant: {
      control: 'select',
      options: variants,
      description:
        'Layout variant for the toast content. `footer` and `progress` are supported only in `expanded` variant.',
      table: {
        type: { summary: 'basic | expanded' },
        defaultValue: { summary: 'basic' },
      },
    },
    duration: {
      control: { type: 'number', min: 0, step: 100 },
      description:
        'Auto-dismiss duration in milliseconds. Use `0` to disable auto-dismiss (persistent toast).',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '5000' },
      },
    },
    progress: {
      control: { type: 'number', min: 0, max: 100, step: 1 },
      if: { arg: 'variant', eq: 'expanded' },
      description: 'Progress value (0-100). Available only for `expanded` variant.',
      table: {
        type: { summary: 'number' },
      },
    },
    footer: {
      if: { arg: 'variant', eq: 'expanded' },
      control: false,
      description:
        'Optional footer content for `expanded` variant only. Accepts `ReactNode` or `(duration) => ReactNode`.',
      table: {
        type: { summary: 'ReactNode | ((duration: number) => ReactNode)' },
      },
    },
    onDismiss: {
      description: 'Callback fired when the toast is dismissed.',
      table: {
        type: { summary: '() => void' },
      },
    },
    children: {
      description: 'Use Toast.Message, Toast.Description, and Toast.Action inside children.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
} satisfies Meta<typeof Toast>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Toast {...args}>
      <Toast.Message>Toast message</Toast.Message>
      <Toast.Action>Label</Toast.Action>
    </Toast>
  ),
  args: {},
};

export const CustomWidthWithMultipleLines: Story = {
  render: (args) => (
    <div className="w-100">
      <Toast {...args}>
        <Toast.Message>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
          ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </Toast.Message>
        <Toast.Action>Label</Toast.Action>
      </Toast>
    </div>
  ),
  args: {},
};

export const Expanded: Story = {
  render: (args) => (
    <Toast {...args} variant="expanded" duration={4000} footer={getFooterLabel}>
      <Toast.Message>Toast message</Toast.Message>
      <Toast.Description>Additional details for this toast.</Toast.Description>
      <Toast.Action variant="secondary">Label</Toast.Action>
    </Toast>
  ),
  args: {
    progress: 55,
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-9">
      {statuses.map((status) => (
        <div key={status} className="flex flex-col gap-9">
          <Toast status={status} {...args}>
            <Toast.Message>Message</Toast.Message>
            <Toast.Action>Label</Toast.Action>
          </Toast>
        </div>
      ))}
    </div>
  ),
  args: {},
};

export const ExpandedVariants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-9">
      {statuses.map((status) => (
        <div key={status} className="flex flex-col gap-9">
          <Toast
            {...args}
            status={status}
            variant="expanded"
            duration={4000}
            footer={getFooterLabel}
          >
            <Toast.Message>Toast message</Toast.Message>
            <Toast.Description>Additional details for {status} toast.</Toast.Description>
            <Toast.Action variant="secondary">Label</Toast.Action>
          </Toast>
        </div>
      ))}
    </div>
  ),
  args: {
    progress: 55,
  },
};

const ToastExampleComponent = () => {
  const { showToast } = useToast();

  return (
    <div className="flex flex-col gap-4 p-6">
      <h3 className="mb-4 text-lg font-semibold">Click buttons to show different toast types:</h3>

      <div className="flex flex-wrap gap-3">
        <Button
          variant="primary"
          onClick={() =>
            showToast({
              content: 'Operation completed successfully!',
              status: 'success',
            })
          }
        >
          Show Success Toast
        </Button>

        <Button
          variant="primary"
          onClick={() =>
            showToast({
              content: 'Something went wrong. Please try again.',
              status: 'error',
            })
          }
        >
          Show Error Toast
        </Button>

        <Button
          variant="primary"
          onClick={() =>
            showToast({
              content: 'Here is some important information.',
              status: 'info',
            })
          }
        >
          Show Info Toast
        </Button>

        <Button
          variant="primary"
          onClick={() =>
            showToast({
              content: 'This is a neutral message.',
              status: 'neutral',
            })
          }
        >
          Show Neutral Toast
        </Button>
      </div>

      <div className="mt-6 rounded-lg bg-gray-50 p-4">
        <h4 className="mb-2 font-medium">Advanced Examples:</h4>
        <div className="flex flex-wrap gap-3">
          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: 'This toast will stay for 10 seconds',
                status: 'info',
                duration: 10000,
              })
            }
          >
            Long Duration (10s)
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: 'This toast stays forever until dismissed',
                status: 'neutral',
                duration: 0,
              })
            }
          >
            Persistent Toast
          </Button>

          <Button
            variant="secondary"
            onClick={() => {
              showToast({ content: 'First toast', status: 'success' });
              setTimeout(() => showToast({ content: 'Second toast', status: 'info' }), 500);
              setTimeout(() => showToast({ content: 'Third toast', status: 'error' }), 1000);
            }}
          >
            Multiple Toasts
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: (
                  <Toast.Message>
                    Custom <strong>toast</strong> content
                  </Toast.Message>
                ),
                status: 'info',
                duration: 7000,
              })
            }
          >
            Custom Content (ReactNode)
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: 'Expanded toast',
                status: 'info',
                duration: 8000,
                variant: 'expanded',
                description: 'Additional details about this notification.',
                footer: getFooterLabel,
              })
            }
          >
            Expanded Toast
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: 'Expanded success',
                status: 'success',
                duration: 6000,
                variant: 'expanded',
                description: 'Your changes have been saved successfully.',
                footer: getFooterLabel,
              })
            }
          >
            Expanded Success
          </Button>

          <Button
            variant="secondary"
            onClick={() =>
              showToast({
                content: 'Changes applied',
                status: 'info',
                action: <Toast.Action variant="secondary">Undo</Toast.Action>,
              })
            }
          >
            Toast With Action
          </Button>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>
          <strong>Tip:</strong> Toasts appear in the bottom-right corner and auto-dismiss after 5
          seconds by default.
        </p>
      </div>
    </div>
  );
};

const usageExampleSource = `import { Button, ToastProvider, useToast } from '@widelab-development/design-system';

const Example = () => {
  const { showToast } = useToast();

  return (
    <Button
      variant="primary"
      onClick={() =>
        showToast({
          content: 'Settings saved successfully',
          status: 'success',
          duration: 5000,
          action: <Toast.Action variant="secondary">Undo</Toast.Action>,
        })
      }
    >
      Show toast
    </Button>
  );
};

export const App = () => (
  <ToastProvider>
    <Example />
  </ToastProvider>
);`;

export const UsageExample: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'How to use Toast API: wrap your app (or app section) with `ToastProvider`, then call `showToast({ content, action, status, duration, variant, description, footer })` from `useToast`. `ToastProvider` is required for `useToast` to work.',
      },
      source: {
        code: usageExampleSource,
        language: 'tsx',
        type: 'code',
      },
    },
  },
  render: () => (
    <ToastProvider>
      <ToastExampleComponent />
    </ToastProvider>
  ),
};
