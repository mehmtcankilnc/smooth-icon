import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCheckCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-3.91-3.537a.75.75 0 0 0-1.18-.926l-6.278 7.99a.25.25 0 0 1-.395-.002l-3.143-4.07a.75.75 0 0 0-1.188.916l3.145 4.071a1.75 1.75 0 0 0 2.76.012z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCheckCircle;
