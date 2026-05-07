import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgKeyboardOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6 14.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M15.5 14.25a.75.75 0 0 1 0 1.5h-7a.75.75 0 0 1 0-1.5zM18 14.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M6 9.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M10 9.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M18 9.25a.75.75 0 0 1 0 1.5h-4a.75.75 0 0 1 0-1.5z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 4.002c2.178.012 3.356.108 4.125.877C22 5.758 22 7.172 22 10v4c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L16 20H8c-2.652 0-4.06 0-4.95-.724l-.171-.155C2 18.242 2 16.828 2 14v-4c0-2.652 0-4.06.724-4.95l.155-.171C3.758 4 5.172 4 8 4h8zM8 5.5c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C3.503 7.601 3.5 8.542 3.5 10v4c0 1.457.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h8c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091v-4c0-1.457-.003-2.398-.097-3.092-.087-.65-.228-.854-.342-.969s-.319-.255-.97-.342C18.399 5.503 17.457 5.5 16 5.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgKeyboardOutlined;
