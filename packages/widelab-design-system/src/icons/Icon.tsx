import type { SVGProps } from 'react';
const SvgIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 14 14"
    {...props}
  >
    <path
      fill="currentColor"
      d="M4.322 4.839 7 7.51l2.678-2.672.822.822-3.5 3.5-3.5-3.5.822-.822Z"
    />
  </svg>
);
export default SvgIcon;
