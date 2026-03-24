import type { SVGProps } from 'react';
const SvgWarning = (props: SVGProps<SVGSVGElement>) => (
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
      d="M.667 14.333h14.666L8 1.667zm8-2H7.333V11h1.334zm0-2.666H7.333V7h1.334z"
    />
  </svg>
);
export default SvgWarning;
