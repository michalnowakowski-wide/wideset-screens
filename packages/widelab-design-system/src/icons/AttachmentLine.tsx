import type { SVGProps } from 'react';
// Remix `attachment-line` — paperclip diagonal.
// Figma 16×16 slot inset: top 8.54%, right 14.64%, bottom 11.99%, left 12%.
const SvgAttachmentLine = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="-1.92 -1.366 16 16"
    {...props}
  >
    <path
      fill="currentColor"
      d="m7.967 3.805-3.772 3.77a.667.667 0 0 0 .943.944l3.772-3.771a1.4 1.4 0 1 0-1.886-1.886L3.252 6.633a2.4 2.4 0 0 0 3.395 3.395l4.148-4.148.943.943-4.148 4.148a3.733 3.733 0 1 1-5.28-5.281l4.609-4.609a2.733 2.733 0 1 1 3.866 3.866l-4.609 4.61a1.733 1.733 0 1 1-2.45-2.451l4.609-4.609z"
    />
  </svg>
);
export default SvgAttachmentLine;
