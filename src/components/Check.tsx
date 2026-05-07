import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgCheck = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m6.5 11.913 3.144 4.071a1 1 0 0 0 1.578.007L17.5 8"
    />
  </svg>
);
export default SvgCheck;
