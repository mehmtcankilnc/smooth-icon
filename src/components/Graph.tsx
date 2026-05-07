import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgGraph = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M11.415 2.005a.75.75 0 0 1 .83.66l.549 4.8a4.25 4.25 0 0 0 3.74 3.741l4.801.549a.75.75 0 0 1 .638.94l-.001.054a10 10 0 0 1-6.145 8.49l-.344.135a10 10 0 0 1-10.288-2.046l-.266-.257a10 10 0 0 1-2.657-4.759l-.08-.36A10 10 0 0 1 6.444 3.685a10 10 0 0 1 4.86-1.66 1 1 0 0 1 .111-.021"
    />
    <path fill={props.color} d="M18 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6" />
  </svg>
);
export default SvgGraph;
