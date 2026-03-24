import * as AvatarPrimitive from '@radix-ui/react-avatar';
import { IconPersonSharp } from 'src/icons';
import { cn } from 'src/lib/utils';

import { ImageProps } from './Avatar.types';
import { avatarVariants } from './Avatar.variants';
import { useAvatarGroupContext } from './AvatarGroup.context';

const AvatarImage = ({
  src,
  alt,
  size,
  shape,
  status,
  initials,
  fallback,
  className,
}: ImageProps) => {
  const context = useAvatarGroupContext();

  const FallbackComponent = () =>
    fallback || initials || <IconPersonSharp className="fill-static-base" />;

  return (
    <>
      <AvatarPrimitive.Image
        src={src}
        alt={alt}
        className={cn(
          avatarVariants({
            size: size || context?.size,
            shape: shape || context?.shape,
            hasStatus: !!status,
            className,
          }),
        )}
      />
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
        <FallbackComponent />
      </AvatarPrimitive.Fallback>
    </>
  );
};

AvatarImage.displayName = 'Avatar.Image';

export { AvatarImage };
