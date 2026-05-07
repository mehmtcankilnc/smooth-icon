import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgChevronDown = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m18 9.5-3.114 3.244c-1.356 1.412-2.034 2.118-2.886 2.118s-1.53-.706-2.886-2.118L6 9.5"
    />
  </svg>
);
export default SvgChevronDown;
