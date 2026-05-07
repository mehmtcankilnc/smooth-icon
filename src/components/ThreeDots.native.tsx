import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgThreeDots = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 16a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5"
    />
  </Svg>
);
export default SvgThreeDots;
