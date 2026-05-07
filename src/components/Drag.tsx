import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgDrag = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M5.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M18.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M5.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M18.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5"
    />
  </svg>
);
export default SvgDrag;
