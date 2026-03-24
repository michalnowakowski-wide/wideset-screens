import { Children } from 'react';
import { cn } from 'src/lib/utils';

import { GroupProps } from './Avatar.types';
import { groupVariants } from './Avatar.variants';
import { AvatarGroupContext } from './AvatarGroup.context';
import { AvatarMore } from './AvatarMore';

const AvatarGroup = ({
  size = 'md',
  shape = 'round',
  layout = 'row',
  className,
  children,
  maxCount,
  onMoreClick,
  ...props
}: GroupProps) => {
  const avatars = Children.toArray(children);

  const displayedAvatars = maxCount ? avatars.slice(0, maxCount) : avatars;
  const moreCount = maxCount && avatars.length > maxCount ? avatars.length - maxCount : 0;

  return (
    <AvatarGroupContext.Provider value={{ size, shape, onMoreClick }}>
      <div className={cn('w-full', groupVariants({ size, layout, className }))} {...props}>
        {displayedAvatars}
        {moreCount > 0 && <AvatarMore>{`+${moreCount}`}</AvatarMore>}
      </div>
    </AvatarGroupContext.Provider>
  );
};

AvatarGroup.displayName = 'Avatar.Group';

export { AvatarGroup };
