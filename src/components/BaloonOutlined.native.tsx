import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBaloonOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.5 2c3.314 0 6 3.134 6 7 0 3.262-1.913 6.003-4.502 6.78L13 16c0 .471 0 .707-.146.854-.118.117-.294.14-.605.144l.001.002a3.25 3.25 0 0 0 3.25 3.25h2a.75.75 0 0 1 0 1.5h-2A4.75 4.75 0 0 1 10.75 17v-.002c-.31-.004-.486-.027-.604-.145C10 16.708 10 16.472 10 16l.001-.22C7.413 15.002 5.5 12.261 5.5 9c0-3.866 2.686-7 6-7m0 1.5C9.223 3.5 7 5.737 7 9s2.223 5.5 4.5 5.5S16 12.263 16 9s-2.223-5.5-4.5-5.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBaloonOutlined;
