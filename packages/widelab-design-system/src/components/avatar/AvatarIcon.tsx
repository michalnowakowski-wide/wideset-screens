import { IconPersonSharp } from 'src/icons';
import { cn } from 'src/lib/utils';

import { IconProps } from './Avatar.types';
import { avatarVariants } from './Avatar.variants';
import { useAvatarGroupContext } from './AvatarGroup.context';

const AvatarIcon = ({ size, shape, Icon, className, status }: IconProps) => {
  const context = useAvatarGroupContext();

  return (
    <div
      role="img"
      aria-label="Default User Icon"
      className={cn(
        'flex items-center justify-center',
        avatarVariants({
          size: size || context?.size,
          shape: shape || context?.shape,
          hasStatus: !!status,
          className,
        }),
      )}
    >
      {Icon || <IconPersonSharp className="fill-static-base" />}
    </div>
  );
};

AvatarIcon.displayName = 'Avatar.Icon';

export { AvatarIcon };
