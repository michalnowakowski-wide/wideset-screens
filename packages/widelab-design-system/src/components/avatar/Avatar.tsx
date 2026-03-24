import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { forwardRef } from 'react';

import { cn } from '../../lib/utils';
import type { AvatarWithSubComponents } from './Avatar.types';
import { AvatarProps } from './Avatar.types';
import { AvatarGroup } from './AvatarGroup';
import { AvatarIcon } from './AvatarIcon';
import { AvatarImage } from './AvatarImage';
import { AvatarInitials } from './AvatarInitials';
import { AvatarMore } from './AvatarMore';
import { AvatarStatus } from './AvatarStatus';

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(({ ...props }, ref) => {
  const renderAvatarContent = () => {
    if (props.src) {
      return <AvatarImage src={props.src} alt={props.src} {...props} />;
    }
    if (props.initials) {
      return <AvatarInitials initials={props.initials} {...props} />;
    }
    return <AvatarIcon {...props} />;
  };

  return (
    <AvatarPrimitive.Root
      className={cn('relative', props.onHover || props.onClick ? 'cursor-pointer' : '')}
      ref={ref}
      onMouseOver={props.onHover}
      onClick={props.onClick}
    >
      {renderAvatarContent()}
      {props.status && <AvatarStatus status={props.status} size={props.size} />}
    </AvatarPrimitive.Root>
  );
}) as AvatarWithSubComponents;

Avatar.displayName = 'Avatar';
Avatar.Group = AvatarGroup;
Avatar.More = AvatarMore;
Avatar.Image = AvatarImage;
Avatar.Icon = AvatarIcon;
Avatar.Initials = AvatarInitials;
Avatar.Status = AvatarStatus;
