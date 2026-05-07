import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPasswordSquircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M8.5 11a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8zM8.5 9.5a2.5 2.5 0 1 0 2.385 3.25H12.5V14a.75.75 0 0 0 1.5 0v-1.25h1.25V14a.75.75 0 0 0 1.5 0v-1.25H17a.75.75 0 0 0 0-1.5h-6.115A2.5 2.5 0 0 0 8.5 9.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPasswordSquircle;
