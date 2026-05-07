import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgClipboard = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10.488 2c-.456 0-.687 0-.879.038a2 2 0 0 0-1.533 1.417l-.035.146-.447.004c-.42.01-.758.04-1.065.123a3.75 3.75 0 0 0-2.651 2.65c-.128.48-.128 1.04-.128 1.858v7.077c0 1.364 0 2.464.116 3.329.121.9.38 1.657.983 2.26.602.601 1.36.86 2.26.98.871.118 1.98.118 3.359.118h3.064c1.378 0 2.488 0 3.36-.117.9-.121 1.657-.38 2.26-.982.601-.602.86-1.36.982-2.26.116-.864.116-1.964.116-3.327V8.235c0-.819 0-1.378-.128-1.857a3.75 3.75 0 0 0-2.651-2.651c-.409-.11-.875-.125-1.511-.127l-.035-.146a2 2 0 0 0-1.534-1.417C14.199 2 13.969 2 13.513 2zm3.766 3.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 1 1 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgClipboard;
