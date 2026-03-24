import * as RadixAccordion from '@radix-ui/react-accordion';
import { cn } from 'src/lib/utils';

import { useAccordionContext } from './Accordion.context';
import { AccordionItemProps } from './Accordion.types';

const AccordionItem = ({ className, children, ...props }: AccordionItemProps) => {
  const { contained } = useAccordionContext();

  return (
    <RadixAccordion.Item
      className={cn(
        'group/item border-static-strong bg-dynamic-secondary-alpha-default overflow-hidden',
        contained ? 'border' : 'border-b',
        contained &&
          'hover:bg-dynamic-secondary-alpha-hover has-active:bg-dynamic-secondary-alpha-pressed rounded-container-md',
        'radix-disabled:border-static-base',
        'has-focus-visible:rounded-container-md has-focus-visible:outline-dynamic-primary-default has-focus-visible:wds-focus-visible',
        className,
      )}
      {...props}
    >
      {children}
    </RadixAccordion.Item>
  );
};

AccordionItem.displayName = 'AccordionItem';

export { AccordionItem };
