import type { SVGProps } from 'react';
const SvgCalendarWeek = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-1.333 -0.667 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M3.333 1.333V0h1.334v1.333h4V0H10v1.333h2.667c.368 0 .666.299.666.667v3.333H12V2.667h-2V4H8.667V2.667H4.667V4H3.333V2.667H1.333V12h4v1.333H.667A.667.667 0 0 1 0 12.667V2c0-.368.298-.667.667-.667zM10 7.333a2.667 2.667 0 1 0 0 5.334 2.667 2.667 0 0 0 0-5.334M6 10a4 4 0 1 1 8 0 4 4 0 0 1-8 0M9.333 8v2.276l1.529 1.529.942-.943-1.138-1.138V8z"
    />
  </svg>
);
export default SvgCalendarWeek;
