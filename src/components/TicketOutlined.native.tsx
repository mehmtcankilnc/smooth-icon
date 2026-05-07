import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTicketOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.75 9.938a.75.75 0 0 1 .75.75v2.624a.75.75 0 0 1-1.5 0v-2.624a.75.75 0 0 1 .75-.75"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M19.5 5A2.5 2.5 0 0 1 22 7.5v1a1.5 1.5 0 0 1-1.347 1.492l-.306.016A1.5 1.5 0 0 0 19 11.5v1a1.5 1.5 0 0 0 1.347 1.492l.306.016A1.5 1.5 0 0 1 22 15.5v1a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 16.5v-1a1.5 1.5 0 0 1 1.347-1.492l.306-.016A1.5 1.5 0 0 0 5 12.5v-1a1.5 1.5 0 0 0-1.347-1.492l-.306-.016A1.5 1.5 0 0 1 2 8.5v-1A2.5 2.5 0 0 1 4.5 5zm-15 1.5a1 1 0 0 0-1 1v1a3 3 0 0 1 3 3v1a3 3 0 0 1-3 3v1a1 1 0 0 0 1 1h9.546a.7.7 0 0 1-.046-.25v-1.312a.75.75 0 0 1 1.5 0v1.312a.7.7 0 0 1-.046.25H19.5a1 1 0 0 0 1-1v-1a3 3 0 0 1-3-3v-1a3 3 0 0 1 3-3v-1a1 1 0 0 0-1-1h-4.046a.7.7 0 0 1 .046.25v1.313a.75.75 0 0 1-1.5 0V6.75c0-.088.018-.172.046-.25z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTicketOutlined;
