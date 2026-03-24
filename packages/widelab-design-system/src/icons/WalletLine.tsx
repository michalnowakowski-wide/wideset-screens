import type { SVGProps } from 'react';
const SvgWalletLine = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 18 18"
    {...props}
  >
    <path
      fill="currentColor"
      d="M13.503 5.25h2.25a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75h-13.5a.75.75 0 0 1-.75-.75V3a.75.75 0 0 1 .75-.75h11.25zm-10.5 1.5v7.5h12v-7.5zm0-3v1.5h9v-1.5zm8.25 6h2.25v1.5h-2.25z"
      opacity={0.75}
    />
  </svg>
);
export default SvgWalletLine;
