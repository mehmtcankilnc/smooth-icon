import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgClose = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m7.476 7.476 4.476 4.476m0 0 4.476 4.476m-4.476-4.476 4.476-4.476m-4.476 4.476-4.476 4.476"
    />
  </svg>
);
export default SvgClose;
