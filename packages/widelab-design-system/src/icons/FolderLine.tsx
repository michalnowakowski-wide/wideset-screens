import type { SVGProps } from 'react';
const SvgFolderLine = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-1.333 -2 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M6.943 1.333h5.724a.667.667 0 0 1 .666.667v9.333a.667.667 0 0 1-.666.667h-12A.667.667 0 0 1 0 11.333V.667A.667.667 0 0 1 .667 0H5.61zM1.333 2.667v8H12v-8z"
    />
  </svg>
);
export default SvgFolderLine;
