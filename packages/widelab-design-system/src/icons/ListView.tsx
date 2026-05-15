import type { SVGProps } from 'react';
const SvgListView = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-2 -2.333 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M3.333.333H12v1.334H3.333zM1 2a1 1 0 1 1 0-2 1 1 0 0 1 0 2M1 6.667a1 1 0 1 1 0-2 1 1 0 0 1 0 2M1 11.267a1 1 0 1 1 0-2 1 1 0 0 1 0 2M3.333 5H12v1.333H3.333zM3.333 9.667H12V11H3.333z"
    />
  </svg>
);
export default SvgListView;
