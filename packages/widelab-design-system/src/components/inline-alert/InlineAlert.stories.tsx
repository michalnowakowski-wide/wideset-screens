import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../button/Button';
import { InlineAlert } from './InlineAlert';
import { useInlineAlert } from './InlineAlert.hooks';
import { type InlineAlertProps } from './InlineAlert.types';

const variants: InlineAlertProps['variant'][] = ['error', 'warning', 'success', 'info'];
const orientations: InlineAlertProps['orientation'][] = ['horizontal', 'vertical'];

const meta = {
  title: 'Components/InlineAlert',
  tags: ['autodocs'],
  component: InlineAlert,
  argTypes: {
    variant: {
      control: 'select',
      options: variants,
      description: 'The visual style variant of the alert.',
      table: {
        type: { summary: 'error | warning | success | info' },
        defaultValue: { summary: 'info' },
      },
    },
    orientation: {
      control: 'select',
      options: orientations,
      description: 'Layout orientation.',
      table: {
        type: { summary: 'horizontal | vertical' },
        defaultValue: { summary: 'horizontal' },
      },
    },
    title: {
      control: 'text',
      description: 'Optional title text.',
      table: {
        type: { summary: 'string' },
      },
    },
    message: {
      control: 'text',
      description: 'Message content.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
    persistent: {
      control: 'boolean',
      description: 'When true, the dismiss button is not rendered.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    onDismiss: {
      description: 'Callback fired when the dismiss button is clicked.',
      table: {
        type: { summary: '() => void' },
      },
    },
    children: {
      description:
        'Use InlineAlert.Title, InlineAlert.Message, and InlineAlert.Action inside children. Slots override title/message props.',
      table: {
        type: { summary: 'ReactNode' },
      },
    },
  },
} satisfies Meta<typeof InlineAlert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Composed: Story = {
  render: (args) => (
    <InlineAlert {...args}>
      <InlineAlert.Title>Title</InlineAlert.Title>
      <InlineAlert.Message>Message</InlineAlert.Message>
      <InlineAlert.Action>Label</InlineAlert.Action>
    </InlineAlert>
  ),
  args: {
    variant: 'info',
  },
};

export const PropsBased: Story = {
  render: (args) => (
    <InlineAlert {...args}>
      <InlineAlert.Action>Label</InlineAlert.Action>
    </InlineAlert>
  ),
  args: {
    title: 'Title',
    message: 'Message',
    variant: 'info',
  },
};

export const AllVariantsHorizontal = () => (
  <div className="flex flex-col gap-11">
    {variants.map((variant) => (
      <InlineAlert key={variant} variant={variant} orientation="horizontal">
        <InlineAlert.Title>Title</InlineAlert.Title>
        <InlineAlert.Message>Message</InlineAlert.Message>
        <InlineAlert.Action>Label</InlineAlert.Action>
      </InlineAlert>
    ))}
  </div>
);

export const AllVariantsVertical = () => (
  <div className="flex flex-col gap-11">
    {variants.map((variant) => (
      <InlineAlert key={variant} variant={variant} orientation="vertical">
        <InlineAlert.Title>Title</InlineAlert.Title>
        <InlineAlert.Message>Message</InlineAlert.Message>
        <InlineAlert.Action>Label</InlineAlert.Action>
      </InlineAlert>
    ))}
  </div>
);

export const VariousCompositions = () => (
  <div className="flex flex-col gap-11">
    <div className="flex flex-col gap-5">
      <InlineAlert variant="info">
        <InlineAlert.Message>Horizontal message without a title.</InlineAlert.Message>
        <InlineAlert.Action>Label</InlineAlert.Action>
      </InlineAlert>
      <InlineAlert variant="success" orientation="vertical">
        <InlineAlert.Message>Vertical message without a title.</InlineAlert.Message>
        <InlineAlert.Action>Label</InlineAlert.Action>
      </InlineAlert>
    </div>
    <div className="flex flex-col gap-5">
      <InlineAlert variant="error">
        <InlineAlert.Title>Title</InlineAlert.Title>
        <InlineAlert.Message>Horizontal message without action button.</InlineAlert.Message>
      </InlineAlert>
      <InlineAlert variant="warning" orientation="vertical">
        <InlineAlert.Title>Title</InlineAlert.Title>
        <InlineAlert.Message>Vertical message without action button.</InlineAlert.Message>
      </InlineAlert>
    </div>
    <div className="flex flex-col gap-5">
      <InlineAlert variant="info">
        <InlineAlert.Message>
          Horizontal message without title and action button.
        </InlineAlert.Message>
      </InlineAlert>
      <InlineAlert variant="success" orientation="vertical">
        <InlineAlert.Message>Vertical message without title and action button.</InlineAlert.Message>
      </InlineAlert>
    </div>
  </div>
);

export const Persistent = () => (
  <InlineAlert persistent>
    <InlineAlert.Title>Persistent alert</InlineAlert.Title>
    <InlineAlert.Message>Message that stays visible until removed externally.</InlineAlert.Message>
    <InlineAlert.Action>Label</InlineAlert.Action>
  </InlineAlert>
);

const usageExampleSource = `import { Button, InlineAlert, useInlineAlert } from '@widelab-development/design-system';

const Example = () => {
  const { ref, showInlineAlert, dismissAllInlineAlerts } = useInlineAlert();

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-wrap gap-5">
        <Button
          variant="primary"
          onClick={() =>
            showInlineAlert({
              variant: 'error',
              title: 'Error',
              message: 'Something went wrong. Please try again.',
              action: <InlineAlert.Action>Retry</InlineAlert.Action>,
            })
          }
        >
          Show Error
        </Button>

        <Button variant="secondary" onClick={dismissAllInlineAlerts}>
          Dismiss All
        </Button>
      </div>

      <InlineAlert.Outlet ref={ref} />
    </div>
  );
};
`;

const ImperativeExampleComponent = () => {
  const { ref, showInlineAlert, dismissAllInlineAlerts } = useInlineAlert();

  return (
    <div className="flex flex-col gap-9">
      <div className="flex flex-wrap gap-5">
        <Button
          variant="primary"
          onClick={() =>
            showInlineAlert({
              variant: 'error',
              title: 'Error',
              message: 'Something went wrong. Please try again.',
              action: <InlineAlert.Action>Retry</InlineAlert.Action>,
            })
          }
        >
          Show Error
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            showInlineAlert({
              variant: 'success',
              title: 'Success',
              message: 'Operation completed successfully.',
            })
          }
        >
          Show Success
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            showInlineAlert({
              variant: 'warning',
              title: 'Warning',
              message: 'This action may have consequences.',
            })
          }
        >
          Show Warning
        </Button>
        <Button
          variant="primary"
          onClick={() =>
            showInlineAlert({
              variant: 'info',
              title: 'Info',
              message: 'Here is some useful information.',
            })
          }
        >
          Show Info
        </Button>
        <Button variant="secondary" onClick={dismissAllInlineAlerts}>
          Dismiss All
        </Button>
      </div>
      <InlineAlert.Outlet ref={ref} />
    </div>
  );
};

export const ImperativeExample: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'How to use InlineAlert API: place `<InlineAlert.Outlet />` in your app, then call `showInlineAlert({ variant, title, message, action })` from `useInlineAlert`.',
      },
      source: {
        code: usageExampleSource,
        language: 'tsx',
        type: 'code',
      },
    },
  },
  render: () => <ImperativeExampleComponent />,
};
