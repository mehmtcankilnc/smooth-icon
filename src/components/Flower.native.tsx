import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFlower = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M12 10.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 1.25a2.58 2.58 0 0 1 2.58 2.464l.086 1.937 1.107-1.215a2.505 2.505 0 0 1 3.715 3.357l-1.373 1.53 2.171.098a2.582 2.582 0 0 1 0 5.158l-1.938.087 1.217 1.107a2.505 2.505 0 0 1-3.358 3.715l-1.53-1.373-.098 2.171a2.582 2.582 0 0 1-5.158 0l-.088-1.938-1.106 1.217a2.505 2.505 0 0 1-3.715-3.358l1.372-1.53-2.17-.098a2.582 2.582 0 0 1 0-5.158l1.937-.088-1.215-1.106a2.505 2.505 0 0 1 3.357-3.715l1.53 1.372.098-2.17A2.58 2.58 0 0 1 12 1.25M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFlower;
