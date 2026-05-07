import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDrag = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M5.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M18.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M5.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M18.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5"
    />
  </Svg>
);
export default SvgDrag;
