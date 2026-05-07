import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTerminal = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8zM9.5 11.25a.75.75 0 0 0 0 1.5h5a.75.75 0 0 0 0-1.5zM5.835 4.83a.75.75 0 0 0-.67 1.34L8.823 8 5.165 9.83a.75.75 0 0 0 .67 1.34l4.106-2.052c.921-.46.921-1.775 0-2.236z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTerminal;
