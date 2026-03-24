import { cn } from 'src/lib/utils';

import { PopupTitleProps } from './Popup.types';

const PopupTitle = ({ className, children, ...props }: PopupTitleProps) => (
  <h2 className={cn('text-static-text-strong typography-title-sm', className)} {...props}>
    {children}
  </h2>
);
PopupTitle.displayName = 'Popup.Title';

export { PopupTitle };
