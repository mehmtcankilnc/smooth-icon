import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTicket = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13.5 5a.5.5 0 0 1 .5.5v2.563a.75.75 0 0 0 1.5 0V5.5A.5.5 0 0 1 16 5h3.5A2.5 2.5 0 0 1 22 7.5v1a1.5 1.5 0 0 1-1.347 1.492l-.306.016A1.5 1.5 0 0 0 19 11.5v1a1.5 1.5 0 0 0 1.347 1.492l.306.016A1.5 1.5 0 0 1 22 15.5v1a2.5 2.5 0 0 1-2.5 2.5H16a.5.5 0 0 1-.5-.5v-2.562a.75.75 0 0 0-1.5 0V18.5a.5.5 0 0 1-.5.5h-9A2.5 2.5 0 0 1 2 16.5v-1a1.5 1.5 0 0 1 1.347-1.492l.306-.016A1.5 1.5 0 0 0 5 12.5v-1a1.5 1.5 0 0 0-1.347-1.492l-.306-.016A1.5 1.5 0 0 1 2 8.5v-1A2.5 2.5 0 0 1 4.5 5zm1.25 4.938a.75.75 0 0 0-.75.75v2.624a.75.75 0 0 0 1.5 0v-2.624a.75.75 0 0 0-.75-.75"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTicket;
