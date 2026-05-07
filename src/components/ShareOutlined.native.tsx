import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgShareOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M17 4a3 3 0 1 1 0 6 3 3 0 0 1-2.37-1.165 1 1 0 0 1-.111.054l-5.706 2.075c.119.323.187.671.187 1.036 0 .363-.068.71-.187 1.031l5.706 2.084a1 1 0 0 1 .109.052 3 3 0 1 1-.593 1.366l-.03-.009-6.084-2.221a3 3 0 1 1-.003-4.608l6.087-2.216.031-.01A3 3 0 0 1 17 4m0 11.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-11-5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11-5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgShareOutlined;
