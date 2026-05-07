import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPlusCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-2.969-.048a.75.75 0 0 0-.75-.75h-5.579v-5.58a.75.75 0 0 0-1.5 0v5.58h-5.58a.75.75 0 0 0 0 1.5h5.58v5.58a.75.75 0 0 0 1.5 0v-5.58h5.58a.75.75 0 0 0 .75-.75"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPlusCircle;
