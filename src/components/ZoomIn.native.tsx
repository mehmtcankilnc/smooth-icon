import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgZoomIn = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0m-4 0a.75.75 0 0 0-.75-.75h-2.5v-2.5a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5A.75.75 0 0 0 14 10"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M21.688 20.565a.751.751 0 0 1-1.061 1.062L16.03 17.03a.75.75 0 0 1 1.06-1.06z"
    />
  </Svg>
);
export default SvgZoomIn;
