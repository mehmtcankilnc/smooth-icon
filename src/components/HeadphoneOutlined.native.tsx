import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgHeadphoneOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 3a7.25 7.25 0 0 1 7.25 7.25v2.774A3 3 0 0 1 21 15.75v2a3 3 0 1 1-6 0v-2a3 3 0 0 1 2.75-2.99v-2.51a5.75 5.75 0 0 0-11.5 0v2.51A3 3 0 0 1 9 15.75v2a3 3 0 1 1-6 0v-2c0-1.21.718-2.251 1.75-2.726V10.25A7.25 7.25 0 0 1 12 3M6 14.25a1.5 1.5 0 0 0-1.5 1.5v2a1.5 1.5 0 0 0 3 0v-2a1.5 1.5 0 0 0-1.5-1.5m12 0a1.5 1.5 0 0 0-1.5 1.5v2a1.5 1.5 0 0 0 3 0v-2a1.5 1.5 0 0 0-1.5-1.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgHeadphoneOutlined;
