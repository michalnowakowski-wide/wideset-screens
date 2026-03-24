import type { SVGProps } from 'react';
const SvgBox3Line = (props: SVGProps<SVGSVGElement>) => (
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
      d="m9 .75 7.125 4.125v8.25L9 17.25l-7.125-4.125v-8.25zM4.12 5.308 9 8.133l4.88-2.825L9 2.483zM3.375 6.61v5.65l4.875 2.823v-5.65zm6.375 8.472 4.875-2.822V6.61L9.75 9.432z"
      opacity={0.75}
    />
  </svg>
);
export default SvgBox3Line;
