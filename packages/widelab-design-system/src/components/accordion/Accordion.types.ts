import * as RadixAccordion from '@radix-ui/react-accordion';
import { type VariantProps } from 'class-variance-authority';
import { ComponentProps } from 'react';
import { SvgIconComponentType } from 'src/types/icon.types';

import { accordionTriggerVariants } from './Accordion.variants';

type CommonProps = {
  contained?: VariantProps<typeof accordionTriggerVariants>['contained'];
};

export type AccordionContextType = CommonProps;

export type AccordionItemProps = ComponentProps<typeof RadixAccordion.Item>;

export type AccordionTriggerProps = ComponentProps<typeof RadixAccordion.Trigger>;

export type AccordionContentProps = ComponentProps<typeof RadixAccordion.Content>;

export type AccordionIconProps = React.SVGProps<SVGSVGElement> & {
  icon: SvgIconComponentType;
};

export type AccordionProps = ComponentProps<typeof RadixAccordion.Root> & CommonProps;
