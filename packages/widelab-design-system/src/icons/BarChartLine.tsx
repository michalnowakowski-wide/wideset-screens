import type { SVGProps } from 'react';
const SvgBarChartLine = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      fill="currentColor"
      d="M2.5 10h1.667v7.5H2.5zm13.333-3.333H17.5V17.5h-1.667zm-6.666-5h1.666V17.5H9.167z"
      opacity={0.75}
    />
  </svg>
);
export default SvgBarChartLine;
