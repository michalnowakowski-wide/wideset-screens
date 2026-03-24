import type { SVGProps } from 'react';
const SvgSecurePaymentLine = (props: SVGProps<SVGSVGElement>) => (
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
      d="m8.253 1.5 5.474 1.71a.75.75 0 0 1 .526.716V5.25h1.5a.75.75 0 0 1 .75.75v6a.75.75 0 0 1-.75.75h-2.415c-.29.383-.643.721-1.05.999L8.253 16.5l-4.035-2.751a4.5 4.5 0 0 1-1.965-3.718V3.926a.75.75 0 0 1 .527-.715zm0 1.57-4.5 1.408v5.553a3 3 0 0 0 1.17 2.376l.14.102 3.19 2.175 2.837-1.934H7.503a.75.75 0 0 1-.75-.75V6a.75.75 0 0 1 .75-.75h5.25v-.772zm0 5.93v2.25h6.75V9zm0-1.5h6.75v-.75h-6.75z"
      opacity={0.75}
    />
  </svg>
);
export default SvgSecurePaymentLine;
