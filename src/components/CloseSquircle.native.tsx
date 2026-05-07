import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCloseSquircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.998 16.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8l.996.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8zm-5.04-.038a.75.75 0 0 0 0-1.06l-3.945-3.946 3.945-3.945a.75.75 0 0 0-1.06-1.06l-3.946 3.944-3.945-3.946a.751.751 0 0 0-1.062 1.06l3.947 3.947-3.947 3.946a.75.75 0 0 0 1.062 1.06l3.945-3.945 3.946 3.945a.75.75 0 0 0 1.06 0"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCloseSquircle;
