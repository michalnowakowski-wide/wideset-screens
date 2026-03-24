import { cn } from 'src/lib/utils';

import { MoreProps } from './Avatar.types';
import { avatarVariants } from './Avatar.variants';
import { useAvatarGroupContext } from './AvatarGroup.context';

const AvatarMore = ({ size, shape, className, children, ...props }: MoreProps) => {
  const context = useAvatarGroupContext();

  return (
    <button
      className={cn(
        'hover:opacity-70',
        context?.onMoreClick ? 'cursor-pointer' : 'pointer-events-none',
        avatarVariants({
          size: size || context?.size,
          shape: shape || context?.shape,
          hasStatus: !!context?.status,
          className,
        }),
      )}
      onClick={context?.onMoreClick}
      {...props}
      type="button"
    >
      {children}
    </button>
  );
};

AvatarMore.displayName = 'Avatar.More';

export { AvatarMore };
