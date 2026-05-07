import * as React from "react";
import type { SVGProps } from "react";
export interface WebIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}
const SvgStop = ({ size = 24, ...props }: WebIconProps) => (
  <svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <path
      fill={props.color}
      d="M15.5 2.5c2.828 0 4.242 0 5.121.879S21.5 5.672 21.5 8.5v7c0 2.828 0 4.242-.879 5.121s-2.293.879-5.121.879h-7c-2.828 0-4.242 0-5.121-.879S2.5 18.328 2.5 15.5v-7c0-2.828 0-4.242.879-5.121S5.672 2.5 8.5 2.5z"
    />
  </svg>
);
export default SvgStop;
