import type { SVGProps } from 'react';
const SvgChevronRight = (props: SVGProps<SVGSVGElement>) => (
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
      d="M6 4.474c-.26.26-.26.68 0 .94L8.587 8 6 10.587a.664.664 0 1 0 .94.94L10 8.467c.26-.26.26-.68 0-.94l-3.06-3.06a.67.67 0 0 0-.94.007"
    />
  </svg>
);
export default SvgChevronRight;
