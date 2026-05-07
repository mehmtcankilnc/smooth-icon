import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronRightSquircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.996 2.002c2.178.012 3.356.108 4.125.877C22 3.758 22 5.172 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2h8zM10.02 5.459a.75.75 0 0 0-1.04 1.082l3.245 3.114c.721.693 1.206 1.161 1.52 1.557.3.379.367.6.367.788s-.067.41-.367.788c-.314.396-.799.864-1.52 1.557L8.98 17.459a.75.75 0 0 0 1.04 1.082l3.244-3.114.022-.023c.68-.652 1.246-1.195 1.634-1.684.406-.512.692-1.056.692-1.72s-.286-1.208-.692-1.72c-.294-.37-.69-.773-1.161-1.23l-.495-.477z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronRightSquircle;
