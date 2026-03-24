import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { cn } from 'src/lib/utils';

import { InitialsProps } from './Avatar.types';
import { avatarVariants } from './Avatar.variants';
import { useAvatarGroupContext } from './AvatarGroup.context';

const AvatarInitials = ({ initials, size, shape, status, className }: InitialsProps) => {
  const context = useAvatarGroupContext();

  return (
    <AvatarPrimitive.Fallback
      className={cn(
        avatarVariants({
          size: size || context?.size,
          shape: shape || context?.shape,
          hasStatus: !!status,
          className,
        }),
      )}
    >
      {initials}
    </AvatarPrimitive.Fallback>
  );
};

AvatarInitials.displayName = 'Avatar.Initials';

export { AvatarInitials };
