import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgPlusCircleOutlined = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M19.031 11.952a.75.75 0 0 1-.75.75h-5.579v5.58a.75.75 0 0 1-1.5 0v-5.58h-5.58a.75.75 0 0 1 0-1.5h5.58v-5.58a.75.75 0 0 1 1.5 0v5.58h5.58a.75.75 0 0 1 .75.75"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10m0-1.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgPlusCircleOutlined;
