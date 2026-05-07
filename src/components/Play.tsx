import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgPlay = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M4.771 2.688c1.522-.862 3.537.347 7.566 2.764l5.196 3.118c2.553 1.532 3.83 2.298 3.83 3.43s-1.277 1.898-3.83 3.43l-5.196 3.118c-4.029 2.417-6.044 3.625-7.566 2.764-1.52-.862-1.521-3.212-1.521-7.91v-2.805c0-4.698 0-7.048 1.521-7.91"
    />
  </svg>
);
export default SvgPlay;
