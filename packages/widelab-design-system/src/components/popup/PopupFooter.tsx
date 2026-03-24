import { cn } from 'src/lib/utils';

import { PopupFooterProps } from './Popup.types';

const PopupFooter = ({ className, variant = 'default', ...props }: PopupFooterProps) => (
  <div
    className={cn(
      'border-dynamic-secondary-default bg-static-background flex border-t px-11 py-9',
      variant === 'default' ? 'justify-end gap-5' : 'justify-between',
      className,
    )}
    {...props}
  />
);
PopupFooter.displayName = 'Popup.Footer';

export { PopupFooter };
