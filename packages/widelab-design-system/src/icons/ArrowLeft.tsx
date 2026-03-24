import type { SVGProps } from 'react';
const SvgArrowLeft = (props: SVGProps<SVGSVGElement>) => (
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
      d="M8.867 11.534 5.8 8.467a.6.6 0 0 1-.141-.217.7.7 0 0 1-.042-.25q0-.133.042-.25a.6.6 0 0 1 .141-.217l3.067-3.066a.63.63 0 0 1 .466-.184q.285 0 .467.184a.63.63 0 0 1 .183.466.63.63 0 0 1-.183.467L7.2 8l2.6 2.6a.63.63 0 0 1 .183.467.63.63 0 0 1-.183.466.63.63 0 0 1-.467.184.63.63 0 0 1-.466-.184"
    />
  </svg>
);
export default SvgArrowLeft;
