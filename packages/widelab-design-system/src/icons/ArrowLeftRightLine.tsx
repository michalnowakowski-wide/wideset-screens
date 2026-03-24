import type { SVGProps } from 'react';
const SvgArrowLeftRightLine = (props: SVGProps<SVGSVGElement>) => (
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
      d="m12.038 9.037 3.712 3.713-3.712 3.712-1.061-1.06 1.902-1.903H3V12h9.879l-1.902-1.901zm-6.076-7.5 1.061 1.061-1.902 1.901H15V6H5.121l1.902 1.902-1.06 1.061L2.25 5.25z"
      opacity={0.75}
    />
  </svg>
);
export default SvgArrowLeftRightLine;
