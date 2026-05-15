import type { SVGProps } from 'react';
const SvgSortDesc = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-2 -2.667 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M11.333 0v8h2l-2.666 3.333L8 8h2V0zM6 9.333v1.334H0V9.333zM7.333 4.667V6H0V4.667zM7.333 0v1.333H0V0z"
    />
  </svg>
);
export default SvgSortDesc;
