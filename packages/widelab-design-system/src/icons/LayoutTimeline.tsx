import type { SVGProps } from 'react';
const SvgLayoutTimeline = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-1.333 -2 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M.667 0A.667.667 0 0 0 0 .667v10.666c0 .369.298.667.667.667h12a.667.667 0 0 0 .666-.667V.667A.667.667 0 0 0 12.667 0zm.666 10.667V1.333H12v9.334zM8 2.667H2.667V4H8zM10.667 8v1.333H5.333V8zM9.333 5.333H4v1.334h5.333z"
    />
  </svg>
);
export default SvgLayoutTimeline;
