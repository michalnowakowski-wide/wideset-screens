import type { SVGProps } from 'react';
const SvgHome = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill="currentColor"
      d="M13 19h6V9.978L12 4.534 5 9.978V19h6v-6h2zM21 20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.489a1 1 0 0 1 .386-.79l8-6.221a1 1 0 0 1 1.228 0l8 6.222a1 1 0 0 1 .386.789z"
    />
  </svg>
);
export default SvgHome;
