import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgFilter3Outlined = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M12.25 17.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M7.5 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <path
      fill={props.color}
      d="M18.25 11.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M16.5 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <path
      fill={props.color}
      d="M12.25 5.25a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5z"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M19 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m-1.5 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgFilter3Outlined;
