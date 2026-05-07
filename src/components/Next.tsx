import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgNext = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M17.75 5.25a.75.75 0 0 1 .75.75v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75M5.5 9.402C5.5 7.093 8 5.65 10 6.804l4.5 2.598c2 1.155 2 4.04 0 5.196L10 17.196l-.188.1c-1.902.933-4.162-.371-4.305-2.484l-.007-.214z"
    />
  </svg>
);
export default SvgNext;
