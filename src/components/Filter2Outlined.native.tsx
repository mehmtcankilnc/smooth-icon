import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFilter2Outlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M8.5 14a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M15.5 11a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5a.75.75 0 0 1 .75-.75M8.5 5a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5A.75.75 0 0 1 8.5 5"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M15.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8zM8 3.5c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C3.503 5.601 3.5 6.542 3.5 8v8c0 1.456.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h8c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091V8c0-1.457-.003-2.398-.097-3.092-.087-.65-.228-.854-.342-.969s-.319-.255-.97-.342C18.399 3.503 17.457 3.5 16 3.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFilter2Outlined;
