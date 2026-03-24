import type { ComponentType, SVGProps } from 'react';

export type SvgIconProps = SVGProps<SVGSVGElement> & {
  title?: string;
  titleId?: string;
  desc?: string;
  descId?: string;
};

/** Component type for SVG icons. Omit 'ref' to avoid Ref type clashes when the consumer uses a different @types/react (e.g. with file: link or separate node_modules). */
export type SvgIconComponentType = ComponentType<Omit<SvgIconProps, 'ref'>>;
