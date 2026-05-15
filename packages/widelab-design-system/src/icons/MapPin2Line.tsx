import type { SVGProps } from 'react';
// Remix `map-pin-2-line` — location pin with circular marker hollow.
// Figma 16×16 slot inset: top 8.33%, right 12.5%, bottom 1.13%, left 12.5%.
const SvgMapPin2Line = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-2 -1.333 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="M6 14.485 1.757 10.243a6 6 0 1 1 8.486 0zM9.3 9.3a4.667 4.667 0 1 0-6.6 0L6 12.6zM6 7.333a1.333 1.333 0 1 1 0-2.666 1.333 1.333 0 0 1 0 2.666"
    />
  </svg>
);
export default SvgMapPin2Line;
