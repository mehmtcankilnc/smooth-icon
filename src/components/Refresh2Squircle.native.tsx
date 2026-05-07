import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRefresh2Squircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16 2c2.828 0 4.242 0 5.121.879l.155.17C22 3.94 22 5.35 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125l-.17.155C20.06 22 18.65 22 16 22H8l-.996-.002c-2.178-.012-3.356-.108-4.125-.877s-.865-1.947-.877-4.125L2 16V8c0-2.828 0-4.242.879-5.121.769-.769 1.947-.865 4.125-.877L8 2zm-3.43 2.512a.75.75 0 0 0-1.058-.081l-1.21 1.038c-.246.211-.492.42-.665.615-.185.208-.387.508-.387.916l.009.147c.04.334.216.587.378.769.173.196.418.404.665.615l1.21 1.038a.75.75 0 0 0 .976-1.138l-.793-.681H12A4.25 4.25 0 1 1 7.75 12a.75.75 0 0 0-1.5 0A5.75 5.75 0 1 0 12 6.25h-.305l.793-.68a.75.75 0 0 0 .081-1.058"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgRefresh2Squircle;
