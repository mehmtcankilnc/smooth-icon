import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgPasswordCircle = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path fill={props.color} d="M8.5 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2M8.5 9.5a2.5 2.5 0 1 0 2.385 3.25H12.5V14a.75.75 0 0 0 1.5 0v-1.25h1.25V14a.75.75 0 0 0 1.5 0v-1.25H17a.75.75 0 0 0 0-1.5h-6.115A2.5 2.5 0 0 0 8.5 9.5"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgPasswordCircle;
