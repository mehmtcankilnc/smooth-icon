import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgKeyboard = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 4.002c2.178.012 3.356.108 4.125.877C22 5.758 22 7.172 22 10v4c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L16 20H8c-2.652 0-4.06 0-4.95-.724l-.171-.155C2 18.242 2 16.828 2 14v-4c0-2.652 0-4.06.724-4.95l.155-.171C3.758 4 5.172 4 8 4h8zM6 14.25a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m2.5 0a.75.75 0 0 0 0 1.5h7a.75.75 0 0 0 0-1.5zm9.5 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m-12-5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m4 0a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5m4 0a.75.75 0 0 0 0 1.5h4a.75.75 0 0 0 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgKeyboard;
