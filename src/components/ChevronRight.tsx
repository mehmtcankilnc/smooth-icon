import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgChevronRight = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m9.5 6 3.244 3.114c1.412 1.356 2.118 2.034 2.118 2.886s-.706 1.53-2.118 2.886L9.5 18"
    />
  </svg>
);
export default SvgChevronRight;
