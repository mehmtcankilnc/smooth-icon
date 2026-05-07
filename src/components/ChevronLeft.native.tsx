import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronLeft = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m14.862 6-3.244 3.114C10.206 10.47 9.5 11.148 9.5 12s.706 1.53 2.118 2.886L14.862 18"
    />
  </Svg>
);
export default SvgChevronLeft;
