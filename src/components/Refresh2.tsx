import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgRefresh2 = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M9.5 5.842H12c4.418 0 8 3.393 8 7.58C20 17.606 16.418 21 12 21s-8-3.393-8-7.579M11 3 9.185 4.475C8.395 5.117 8 5.438 8 5.842s.395.725 1.185 1.367L11 8.684"
    />
    <path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M9.5 5.842H12c4.418 0 8 3.393 8 7.58C20 17.606 16.418 21 12 21s-8-3.393-8-7.579M11 3 9.185 4.475C8.395 5.117 8 5.438 8 5.842s.395.725 1.185 1.367L11 8.684"
    />
  </svg>
);
export default SvgRefresh2;
