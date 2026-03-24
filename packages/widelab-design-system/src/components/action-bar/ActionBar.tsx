import { cn } from '../../lib/utils';
import { ActionBarProps } from './ActionBar.types';

export const ActionBar = ({ className, children, ...props }: ActionBarProps) => (
  <div
    className={cn(
      `rounded-container-lg bg-static-overlay shadow-elevation-md sticky top-6 z-[600] mx-auto flex w-fit items-center justify-between gap-19 border px-11 py-9`,
      className,
    )}
    {...props}
  >
    {children}
  </div>
);

ActionBar.displayName = 'ActionBar';
