import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgChevronRightCircleOutlined = ({
  size = 24,
  ...props
}: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M8.959 5.48a.75.75 0 0 1 1.06-.021l3.245 3.114.495.477c.47.457.867.86 1.16 1.23.407.512.693 1.056.693 1.72s-.286 1.208-.692 1.72c-.392.495-.966 1.044-1.656 1.707L10.02 18.54a.75.75 0 0 1-1.04-1.082l3.245-3.114c.721-.693 1.206-1.161 1.52-1.557.3-.379.367-.6.367-.788s-.067-.41-.367-.788c-.314-.396-.799-.864-1.52-1.557L8.98 6.541a.75.75 0 0 1-.021-1.06"
    />
    <path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgChevronRightCircleOutlined;
