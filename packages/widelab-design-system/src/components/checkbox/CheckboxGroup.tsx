import { cn } from 'src/lib/utils';

import { CheckboxGroupProps } from './Checkbox.types';

const CheckboxGroup = ({ orientation = 'vertical', children }: CheckboxGroupProps) => (
  <div className={cn('flex', orientation === 'vertical' ? 'flex-col gap-7' : 'gap-11')}>
    {children}
  </div>
);

CheckboxGroup.displayName = 'Checkbox.Group';

export { CheckboxGroup };
