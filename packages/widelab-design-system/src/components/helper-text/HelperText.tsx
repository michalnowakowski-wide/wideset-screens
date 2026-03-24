import { IconCheckCircle, IconError, IconWarning } from 'src/icons';

import { HelperTextProps } from './HelperText.types';
import { helperTextIconVariants, helperTextVariants } from './HelperText.variants';

const iconsByState = {
  error: IconError,
  warning: IconWarning,
  success: IconCheckCircle,
};

export const HelperText = ({ children, state, showIcon, ...props }: HelperTextProps) => {
  if (!children && !showIcon) return null;

  const Icon = iconsByState[state as keyof typeof iconsByState];

  return (
    <span className={helperTextVariants({ state })} {...props}>
      {showIcon && state && state !== 'default' && (
        <Icon className={helperTextIconVariants({ state })} />
      )}
      {children}
    </span>
  );
};
