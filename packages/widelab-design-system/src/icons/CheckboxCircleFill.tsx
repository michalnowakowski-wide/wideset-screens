import type { SVGProps } from 'react';
const SvgCheckboxCircleFill = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      fill="currentColor"
      d="M10 18.333a8.333 8.333 0 1 0 0-16.666 8.333 8.333 0 0 0 0 16.666m4.547-10.452-5.38 5.38L5.66 9.757l1.178-1.178 2.328 2.327 4.202-4.203z"
    />
  </svg>
);
export default SvgCheckboxCircleFill;
