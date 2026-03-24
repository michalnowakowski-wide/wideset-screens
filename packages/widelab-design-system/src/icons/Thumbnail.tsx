import type { SVGProps } from 'react';
const SvgThumbnail = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 32 32"
    {...props}
  >
    <path
      fill="#4E3EE0"
      d="M0 16C0 8.458 0 4.686 2.343 2.343S8.458 0 16 0c7.543 0 11.314 0 13.657 2.343S32 8.458 32 16c0 7.543 0 11.314-2.343 13.657S23.543 32 16 32c-7.542 0-11.314 0-13.657-2.343S0 23.543 0 16"
    />
    <path
      fill="#fff"
      d="M21.69 12s-2.072 5.322-2.152 5.518c-.043-.096-2.36-5.518-2.36-5.518h-2.09s-2.312 5.518-2.347 5.592c-.037-.076-2.5-5.592-2.5-5.592H8l3.743 8h2.062l2.343-5.66h.037c.026.055 2.395 5.66 2.395 5.66h2.124s3.273-7.93 3.296-7.995L21.694 12z"
    />
  </svg>
);
export default SvgThumbnail;
