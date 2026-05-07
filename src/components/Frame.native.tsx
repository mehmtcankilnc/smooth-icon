import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFrame = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M7 17a.5.5 0 0 1 .5.5v2.75a.75.75 0 0 1-1.5 0V18.5H3.75a.75.75 0 0 1 0-1.5zM20.25 17a.75.75 0 0 1 0 1.5H18v1.75a.75.75 0 0 1-1.5 0V17.5a.5.5 0 0 1 .5-.5zM14.5 6a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 .5.5h2a.5.5 0 0 1 .5.5V15a.5.5 0 0 1-.5.5h-2a.5.5 0 0 0-.5.5v2a.5.5 0 0 1-.5.5h-5A.5.5 0 0 1 9 18v-2a.5.5 0 0 0-.5-.5h-2A.5.5 0 0 1 6 15V9.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 0 .5-.5v-2a.5.5 0 0 1 .5-.5zM6.75 3a.75.75 0 0 1 .75.75V7a.5.5 0 0 1-.5.5H3.75a.75.75 0 0 1 0-1.5H6V3.75A.75.75 0 0 1 6.75 3M17.25 3a.75.75 0 0 1 .75.75V6h2.25a.75.75 0 0 1 0 1.5H17a.5.5 0 0 1-.5-.5V3.75a.75.75 0 0 1 .75-.75"
    />
  </Svg>
);
export default SvgFrame;
