import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRefresh1Squircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8zM12.488 4.43a.75.75 0 0 0-.976 1.138l.793.681H12A5.75 5.75 0 1 0 17.75 12a.75.75 0 0 0-1.5 0A4.25 4.25 0 1 1 12 7.75h.305l-.793.68a.75.75 0 0 0 .976 1.14l1.21-1.039c.246-.211.492-.42.665-.615.162-.182.337-.435.378-.769L14.75 7c0-.408-.202-.708-.387-.916-.173-.196-.418-.404-.665-.615z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgRefresh1Squircle;
