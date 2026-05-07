import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgPause = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M7.5 3A2.5 2.5 0 0 1 10 5.5v13l-.013.256a2.5 2.5 0 0 1-4.974 0L5 18.5v-13A2.5 2.5 0 0 1 7.5 3M16.5 3A2.5 2.5 0 0 1 19 5.5v13l-.013.256a2.5 2.5 0 0 1-4.974 0L14 18.5v-13A2.5 2.5 0 0 1 16.5 3"
    />
  </svg>
);
export default SvgPause;
