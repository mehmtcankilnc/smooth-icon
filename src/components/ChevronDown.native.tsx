import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronDown = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m18 9.5-3.114 3.244c-1.356 1.412-2.034 2.118-2.886 2.118s-1.53-.706-2.886-2.118L6 9.5"
    />
  </Svg>
);
export default SvgChevronDown;
