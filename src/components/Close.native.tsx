import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgClose = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="m7.476 7.476 4.476 4.476m0 0 4.476 4.476m-4.476-4.476 4.476-4.476m-4.476 4.476-4.476 4.476"
    />
  </Svg>
);
export default SvgClose;
