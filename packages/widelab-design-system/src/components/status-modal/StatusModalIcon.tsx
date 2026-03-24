import * as React from 'react';
import { IconCheckboxCircleFill, IconError, IconInfo } from 'src/icons';

import { StatusModalOrientation, StatusModalStatus } from './StatusModal.types';
import { statusModalIconVariants } from './StatusModal.variants';

const iconsMap: Record<Exclude<StatusModalStatus, 'neutral'>, typeof IconCheckboxCircleFill> = {
  error: IconError,
  positive: IconCheckboxCircleFill,
  information: IconInfo,
  notice: IconError,
};

type StatusModalIconProps = {
  status: Exclude<StatusModalStatus, 'neutral'>;
  orientation: StatusModalOrientation;
};

const StatusModalIcon = React.forwardRef<SVGSVGElement, StatusModalIconProps>(
  ({ status, orientation }, ref) => {
    const IconComponent = iconsMap[status];

    return (
      <IconComponent
        ref={ref}
        className={statusModalIconVariants({ status, orientation })}
        aria-hidden
      />
    );
  },
);
StatusModalIcon.displayName = 'StatusModal.Icon';

export { StatusModalIcon };
