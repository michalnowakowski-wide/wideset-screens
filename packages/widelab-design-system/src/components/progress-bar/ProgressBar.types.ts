import * as ProgressPrimitive from '@radix-ui/react-progress';

export type ProgressBarProps = React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> & {
  variant?: 'default' | 'success' | 'error';
  label?: string;
  description?: string;
  type?: 'bar' | 'circle';
  fixedWidth?: boolean;
};
