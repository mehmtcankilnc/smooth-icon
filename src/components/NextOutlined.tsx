import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgNextOutlined = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M17.75 5.25A.75.75 0 0 0 17 6v12a.75.75 0 0 0 1.5 0V6a.75.75 0 0 0-.75-.75"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="m5.5 14.598.007.213c.143 2.114 2.403 3.418 4.305 2.486l.188-.1 4.5-2.6c2-1.154 2-4.04 0-5.195L10 6.804c-2-1.155-4.5.289-4.5 2.598zM7 9.402a1.5 1.5 0 0 1 2.25-1.3l4.5 2.6c1 .576 1 2.02 0 2.597l-4.5 2.599a1.5 1.5 0 0 1-2.25-1.3z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgNextOutlined;
