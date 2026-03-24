import type { SVGProps } from 'react';
const SvgStar = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      fill="#FFEFD1"
      stroke="#EDA011"
      strokeLinecap="square"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      d="M8.52 3.308a1 1 0 0 1 1.793 0l1.446 2.929a1 1 0 0 0 .753.547l3.233.47a1 1 0 0 1 .554 1.705l-2.34 2.28a1 1 0 0 0-.287.886l.553 3.22a1 1 0 0 1-1.451 1.054l-2.892-1.52a1 1 0 0 0-.93 0L6.06 16.4a1 1 0 0 1-1.45-1.054l.551-3.22a1 1 0 0 0-.287-.885l-2.34-2.28a1 1 0 0 1 .555-1.706l3.233-.47a1 1 0 0 0 .753-.547z"
    />
  </svg>
);
export default SvgStar;
