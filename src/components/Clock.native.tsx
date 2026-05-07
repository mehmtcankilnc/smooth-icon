import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgClock = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18m0 3a.75.75 0 0 0-.75.75v3.736a4.25 4.25 0 0 1-.714 2.358l-1.16 1.74a.75.75 0 1 0 1.248.832l1.16-1.74c.63-.945.966-2.055.966-3.19V6.75A.75.75 0 0 0 12 6"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M4.237 2.47a.75.75 0 1 1 1.06 1.06L3.53 5.298a.75.75 0 1 1-1.06-1.06zM18.53 2.47a.75.75 0 0 1 1.06 0l1.768 1.767a.75.75 0 0 1-1.06 1.06L18.53 3.53a.75.75 0 0 1 0-1.06"
    />
  </Svg>
);
export default SvgClock;
