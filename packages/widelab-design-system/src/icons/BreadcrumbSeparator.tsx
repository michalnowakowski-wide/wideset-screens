import type { SVGProps } from 'react';
const SvgBreadcrumbSeparator = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 12 12"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m4.5.5 4 5.5-4 5.5"
      opacity={0.75}
    />
  </svg>
);
export default SvgBreadcrumbSeparator;
