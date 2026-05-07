import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgQuestionMarkCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 15a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m1.169-11.334a3.97 3.97 0 0 0-4.34 1.465 4 4 0 0 0-.68 1.542c-.077.377.213.7.587.743l.076.005c.41.005.738-.33.865-.72a2.48 2.48 0 0 1 3.066-1.61l.182.061a2.48 2.48 0 0 1 .048 4.608q-.368.15-.76.178c-.408.03-.813.267-.905.666a.7.7 0 0 0-.019.166.7.7 0 0 0-.039.23v2.5a.75.75 0 0 0 1.5 0v-2.136q.404-.073.786-.228a3.97 3.97 0 0 0 1.67-1.29l.174-.251a3.967 3.967 0 0 0-2.211-5.929"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgQuestionMarkCircle;
