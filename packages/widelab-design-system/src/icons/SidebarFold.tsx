import type { SVGProps } from 'react';
const SvgSidebarFold = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M3.333 3.333h5.334v9.334H3.333zm9.334 9.334H10V3.333h2.667zM2.667 2A.667.667 0 0 0 2 2.667v10.666c0 .368.298.667.667.667h10.666a.667.667 0 0 0 .667-.667V2.667A.667.667 0 0 0 13.333 2zm2 6 2.666-2.333v4.666z"
    />
  </svg>
);
export default SvgSidebarFold;
