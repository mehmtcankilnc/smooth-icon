import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgChevronUp = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m6 14.5 3.114-3.244C10.47 9.844 11.148 9.138 12 9.138s1.53.706 2.886 2.118L18 14.5"
    />
  </svg>
);
export default SvgChevronUp;
