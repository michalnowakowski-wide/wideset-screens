import type { SVGProps } from 'react';
// Remix `edit-line` — pencil-over-underscore "edit" / "customize" glyph.
// Figma inset in 16×16 slot: top 8%, right 12.5%, bottom 8.79%, left 12.5%.
const SvgEditLine = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-2 -1.28 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M2.276 9.314 9.038 2.552 8.095 1.61 1.333 8.371v.943zM2.828 10.647H0V7.819L7.623.195a.667.667 0 0 1 .943 0l1.886 1.886a.667.667 0 0 1 0 .943l-7.624 7.623zM0 11.98h12v1.334H0z"
    />
  </svg>
);
export default SvgEditLine;
