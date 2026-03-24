import type { SVGProps } from 'react';
const SvgSearch = (props: SVGProps<SVGSVGElement>) => (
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
      d="m12.02 11.078 2.856 2.855-.943.943-2.855-2.855a5.97 5.97 0 0 1-3.744 1.312c-3.312 0-6-2.688-6-6s2.687-6 6-6c3.312 0 6 2.688 6 6a5.97 5.97 0 0 1-1.313 3.745m-1.337-.495a4.665 4.665 0 0 0-3.35-7.917 4.665 4.665 0 0 0-4.666 4.667 4.665 4.665 0 0 0 7.916 3.35z"
    />
  </svg>
);
export default SvgSearch;
