import type { SVGProps } from 'react';
const SvgTableLine = (props: SVGProps<SVGSVGElement>) => (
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
      d="M.667 0A.667.667 0 0 0 0 .667v10.666c0 .369.298.667.667.667h12a.667.667 0 0 0 .666-.667V.667A.667.667 0 0 0 12.667 0zM4 1.333v2H1.333v-2zM1.333 7.333V4.667H4v2.666zm0 1.334H4v2H1.333zm4 0H12v2H5.333zM12 7.333H5.333V4.667H12zm0-6v2H5.333v-2z"
    />
  </svg>
);
export default SvgTableLine;
