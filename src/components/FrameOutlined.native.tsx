import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFrameOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M17.25 3a.75.75 0 0 1 .75.75V6h2.25a.75.75 0 0 1 0 1.5H18V17h2.25a.75.75 0 0 1 0 1.5H18v1.75a.75.75 0 0 1-1.5 0V18.5h-9v1.75a.75.75 0 0 1-1.5 0V18.5H3.75a.75.75 0 0 1 0-1.5H6V7.5H3.75a.75.75 0 0 1 0-1.5H6V3.75a.75.75 0 0 1 1.5 0V6h9V3.75a.75.75 0 0 1 .75-.75M7.5 17h9V7.5h-9z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFrameOutlined;
