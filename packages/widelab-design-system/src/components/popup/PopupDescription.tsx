import { cn } from 'src/lib/utils';

import { PopupDescriptionProps } from './Popup.types';

const PopupDescription = ({ className, ...props }: PopupDescriptionProps) => (
  <p className={cn('text-static-text-subtle typography-body-md', className)} {...props} />
);
PopupDescription.displayName = 'Popup.Description';

export { PopupDescription };
