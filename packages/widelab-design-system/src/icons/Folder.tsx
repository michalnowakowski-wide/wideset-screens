import type { SVGProps } from 'react';
const SvgFolder = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15.701 6.125H12.51a1.71 1.71 0 0 1-1.467-.833l-.542-.909a1.71 1.71 0 0 0-1.466-.833H4.01c-.95 0-1.717.767-1.717 1.717v9.15c0 1.108.9 2.008 2.008 2.008h11.4a2.01 2.01 0 0 0 2.009-2.008V8.125c0-1.1-.9-2-2.009-2"
    />
    <path
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15.701 6.125H2.293v8.308c0 1.109.9 2.009 2.008 2.009h11.4a2.01 2.01 0 0 0 2.009-2.009V8.142c0-1.117-.9-2.017-2.009-2.017"
    />
  </svg>
);
export default SvgFolder;
