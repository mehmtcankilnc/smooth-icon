import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRefresh1Circle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m.488 2.43a.75.75 0 0 0-.976 1.14l.793.68H12A5.75 5.75 0 1 0 17.75 12a.75.75 0 0 0-1.5 0A4.25 4.25 0 1 1 12 7.75h.305l-.793.68a.75.75 0 0 0 .976 1.14l1.21-1.039c.246-.211.492-.42.665-.615.162-.182.337-.435.378-.769L14.75 7c0-.408-.202-.708-.387-.916-.173-.196-.418-.404-.665-.615z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgRefresh1Circle;
