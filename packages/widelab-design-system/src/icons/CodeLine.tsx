import type { SVGProps } from 'react';
const SvgCodeLine = (props: SVGProps<SVGSVGElement>) => (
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
      d="M24 12l-5.657 5.657-1.414-1.414L21.172 12l-4.243-4.243 1.414-1.414zM2.828 12l4.243 4.243-1.415 1.414L0 12l5.656-5.657 1.415 1.414zM9.788 21H7.66L14.212 3h2.128z"
    />
  </svg>
);
export default SvgCodeLine;
