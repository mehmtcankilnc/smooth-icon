import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRefresh1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M14.5 5.842H12c-4.418 0-8 3.393-8 7.58C4 17.606 7.582 21 12 21s8-3.393 8-7.579M13 3l1.815 1.475c.79.642 1.185.963 1.185 1.367s-.395.725-1.185 1.367L13 8.684"
    />
  </Svg>
);
export default SvgRefresh1;
