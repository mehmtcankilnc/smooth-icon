import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronUp = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m6 14.5 3.114-3.244C10.47 9.844 11.148 9.138 12 9.138s1.53.706 2.886 2.118L18 14.5"
    />
  </Svg>
);
export default SvgChevronUp;
