import type { SVGProps } from 'react';
const SvgLayoutBoard = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-2 -2 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M7.333 12a.667.667 0 0 1-.666-.667V6c0-.368.298-.667.666-.667h4c.369 0 .667.299.667.667v5.333a.667.667 0 0 1-.667.667zM.667 6.667A.667.667 0 0 1 0 6V.667C0 .298.298 0 .667 0h4c.368 0 .666.298.666.667V6a.667.667 0 0 1-.666.667zM4 5.333v-4H1.333v4zM.667 12A.667.667 0 0 1 0 11.333V8.667C0 8.298.298 8 .667 8h4c.368 0 .666.298.666.667v2.666A.667.667 0 0 1 4.667 12zm.666-1.333H4V9.333H1.333zM8 10.667h2.667v-4H8zM6.667.667C6.667.298 6.965 0 7.333 0h4c.369 0 .667.298.667.667v2.666A.667.667 0 0 1 11.333 4h-4a.667.667 0 0 1-.666-.667zM8 1.333v1.334h2.667V1.333z"
    />
  </svg>
);
export default SvgLayoutBoard;
