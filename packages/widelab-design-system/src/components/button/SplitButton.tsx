import React from 'react';

import { Button } from './Button';
import { ButtonContext } from './Button.context';
import { SplitButtonWithSubComponents } from './Button.types';
import { ButtonIcon } from './ButtonIcon';
import { ButtonTruncatedText } from './ButtonTruncatedText';
import {
  splitButtonContentVariants,
  splitButtonIconVariants,
  splitButtonIconWrapperVariants,
  splitButtonVariants,
} from './SplitButton.variants';

const SplitButton = React.forwardRef(
  (
    { className, type = 'button' as const, preset, variant, size, children, icon: Icon, ...props },
    ref,
  ) => (
    <ButtonContext.Provider value={{ size, preset }}>
      <button
        className={splitButtonVariants({ preset, size, variant, className })}
        ref={ref}
        type={type}
        {...props}
      >
        <span className={splitButtonContentVariants({ size })}>{children}</span>
        <div className={splitButtonIconWrapperVariants({ size, preset, variant })}>
          <Button.Icon Icon={Icon} className={splitButtonIconVariants({ size })} />
        </div>
      </button>
    </ButtonContext.Provider>
  ),
) as SplitButtonWithSubComponents;

SplitButton.displayName = 'SplitButton';
SplitButton.variants = splitButtonVariants;
SplitButton.Icon = ButtonIcon;
SplitButton.TruncatedText = ButtonTruncatedText;

export { SplitButton };
