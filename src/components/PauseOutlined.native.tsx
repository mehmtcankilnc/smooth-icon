import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPauseOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M7.5 3A2.5 2.5 0 0 1 10 5.5v13l-.013.256a2.5 2.5 0 0 1-4.974 0L5 18.5v-13A2.5 2.5 0 0 1 7.5 3m0 1.5a1 1 0 0 0-1 1v13a1 1 0 1 0 2 0v-13a1 1 0 0 0-1-1M16.5 3A2.5 2.5 0 0 1 19 5.5v13l-.013.256a2.5 2.5 0 0 1-4.974 0L14 18.5v-13A2.5 2.5 0 0 1 16.5 3m0 1.5a1 1 0 0 0-1 1v13a1 1 0 1 0 2 0v-13a1 1 0 0 0-1-1"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPauseOutlined;
