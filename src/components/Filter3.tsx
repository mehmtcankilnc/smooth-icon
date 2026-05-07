import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgFilter3 = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M16.5 15.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12.25 17.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zM7.5 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M18.25 11.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zM16.5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12.25 5.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z"
    />
  </svg>
);
export default SvgFilter3;
