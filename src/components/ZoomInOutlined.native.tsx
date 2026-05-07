import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgZoomInOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14 10a.75.75 0 0 1-.75.75h-2.5v2.5a.75.75 0 1 1-1.5 0v-2.5h-2.5a.75.75 0 0 1 0-1.5h2.5v-2.5a.75.75 0 0 1 1.5 0v2.5h2.5A.75.75 0 0 1 14 10"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-1.5 0a6.5 6.5 0 1 0-13 0 6.5 6.5 0 0 0 13 0"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M21.687 20.565a.751.751 0 0 1-1.06 1.062L16.03 17.03a.75.75 0 0 1 1.06-1.06z"
    />
  </Svg>
);
export default SvgZoomInOutlined;
