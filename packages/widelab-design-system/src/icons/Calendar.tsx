import type { SVGProps } from 'react';
const SvgCalendar = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="1em"
    height="1em"
    fill="none"
    viewBox="0 0 14 14"
    {...props}
  >
    <g clipPath="url(#calendar_svg__a)">
      <path
        fill="currentColor"
        d="M11.667 1.75h-.584v-.583A.585.585 0 0 0 10.5.583a.585.585 0 0 0-.583.584v.583H4.083v-.583A.585.585 0 0 0 3.5.583a.585.585 0 0 0-.583.584v.583h-.584a1.17 1.17 0 0 0-1.166 1.167v9.333a1.17 1.17 0 0 0 1.166 1.167h9.334a1.17 1.17 0 0 0 1.166-1.167V2.917a1.17 1.17 0 0 0-1.166-1.167m-.584 10.5H2.917a.585.585 0 0 1-.584-.583v-7h9.334v7c0 .32-.263.583-.584.583"
      />
    </g>
    <defs>
      <clipPath id="calendar_svg__a">
        <path fill="#fff" d="M0 0h14v14H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgCalendar;
