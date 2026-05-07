import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowRight = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M7.054 6.514a.75.75 0 0 1 1.143.972L7.625 7zM5.577 9.41l.572.486zm0 5.182-.571.485zm2.62 1.923a.75.75 0 1 1-1.143.972L7.625 17zm11.678-5.264a.75.75 0 0 1 0 1.5v-1.5m-15 1.5a.75.75 0 0 1 0-1.5v1.5M7.625 7l.572.486-2.048 2.41-.572-.487-.571-.485 2.048-2.41zm-2.048 7.59.572-.485 2.048 2.41-.572.485-.571.486-2.048-2.41zm0-5.18.572.485c-.539.633-.896 1.056-1.127 1.409-.22.335-.272.53-.272.696h-1.5c0-.569.211-1.051.517-1.518.294-.45.725-.955 1.239-1.558zm0 5.18-.571.486c-.514-.603-.945-1.108-1.239-1.558-.306-.467-.517-.95-.517-1.518h1.5c0 .166.052.36.272.696.23.353.588.776 1.127 1.409zM19.875 12v.75h-15v-1.5h15z"
    />
  </Svg>
);
export default SvgArrowRight;
