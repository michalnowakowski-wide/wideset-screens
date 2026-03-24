import type { SVGProps } from 'react';
const SvgArrowRight = (props: SVGProps<SVGSVGElement>) => (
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
      d="M5.8 11.534a.63.63 0 0 1-.183-.467q0-.285.183-.467L8.4 8 5.8 5.4a.63.63 0 0 1-.183-.467q0-.282.183-.466a.63.63 0 0 1 .467-.184q.283 0 .466.184L9.8 7.533a.6.6 0 0 1 .142.217.7.7 0 0 1 .041.25.7.7 0 0 1-.041.25.6.6 0 0 1-.142.217l-3.067 3.066a.63.63 0 0 1-.466.184.63.63 0 0 1-.467-.184"
    />
  </svg>
);
export default SvgArrowRight;
