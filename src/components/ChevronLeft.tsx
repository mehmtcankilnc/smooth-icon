import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgChevronLeft = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m14.862 6-3.244 3.114C10.206 10.47 9.5 11.148 9.5 12s.706 1.53 2.118 2.886L14.862 18"
    />
  </svg>
);
export default SvgChevronLeft;
