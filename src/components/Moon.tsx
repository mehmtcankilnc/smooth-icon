import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgMoon = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M4.516 5.031c3-3 4-2.5 4-2.5 2 1-2 6 2.5 10.5s9.5.5 10.5 2.505c0 0 .5.995-2.5 3.995-2.395 2.395-6.065 2.56-10.5 1.002-1.12-.393-2-1.002-3-2.002s-1.607-1.876-2-2.995c-1.56-4.437-1.396-8.109 1-10.505"
    />
  </svg>
);
export default SvgMoon;
