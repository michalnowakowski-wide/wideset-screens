import type { SVGProps } from 'react';
const SvgChevronLeft = (props: SVGProps<SVGSVGElement>) => (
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
      d="M10 4.47a.664.664 0 0 0-.94 0L6 7.53c-.26.26-.26.68 0 .94l3.06 3.06a.664.664 0 1 0 .94-.94L7.413 7.997 10 5.41a.676.676 0 0 0 0-.94"
    />
  </svg>
);
export default SvgChevronLeft;
