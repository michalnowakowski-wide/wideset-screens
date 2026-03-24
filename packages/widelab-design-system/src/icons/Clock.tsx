import type { SVGProps } from 'react';
const SvgClock = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.001 17.708a7.708 7.708 0 1 0 0-15.416 7.708 7.708 0 0 0 0 15.416M10.002 10.683l-2.5-1.717M10.002 10.683l3.425-2.575"
    />
  </svg>
);
export default SvgClock;
