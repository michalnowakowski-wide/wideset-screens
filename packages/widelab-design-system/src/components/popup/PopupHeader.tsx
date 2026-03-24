import { cn } from 'src/lib/utils';

import { PopupHeaderProps } from './Popup.types';

const PopupHeader = ({ className, ...props }: PopupHeaderProps) => (
  <div className={cn('px-11 py-9', className)} {...props} />
);
PopupHeader.displayName = 'Popup.Header';

export { PopupHeader };
