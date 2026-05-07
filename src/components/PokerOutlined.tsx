import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgPokerOutlined = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M15.25 14.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zM9 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2M15 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgPokerOutlined;
