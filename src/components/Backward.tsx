import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgBackward = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M17.25 6.804c2-1.155 4.5.29 4.5 2.598v5.196l-.006.214c-.144 2.113-2.404 3.417-4.305 2.485l-.189-.1-4.5-2.6-.007.215c-.143 2.113-2.402 3.417-4.304 2.485l-.189-.1-4.5-2.6c-2-1.154-2-4.04 0-5.195l4.5-2.598c1.938-1.119 4.344.201 4.493 2.385l.007.213z"
    />
  </svg>
);
export default SvgBackward;
