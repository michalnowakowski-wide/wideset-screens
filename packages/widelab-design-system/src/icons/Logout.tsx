import type { SVGProps } from 'react';
const SvgLogout = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <g stroke="currentColor" strokeMiterlimit={10} strokeWidth={1.5} clipPath="url(#logout_svg__a)">
      <path d="M7.917 10.417h10" />
      <path strokeLinecap="square" d="m14.584 13.75 3.333-3.333-3.334-3.334" />
      <path strokeLinecap="square" d="M16.25 3.75v-2.5H4.584v18.333H16.25v-2.5" />
    </g>
    <defs>
      <clipPath id="logout_svg__a">
        <path fill="currentColor" d="M0 0h20v20H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgLogout;
