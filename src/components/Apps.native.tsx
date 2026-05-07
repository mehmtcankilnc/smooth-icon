import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgApps = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4M12 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4M18 16a2 2 0 1 1 0 4 2 2 0 0 1 0-4M6 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4M12 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4M18 10a2 2 0 1 1 0 4 2 2 0 0 1 0-4M6 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4M12 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4M18 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4"
    />
  </Svg>
);
export default SvgApps;
