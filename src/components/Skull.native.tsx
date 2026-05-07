import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSkull = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M8.5 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2M15.5 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2a9 9 0 0 1 9 9v4.05l-.008.18a2.01 2.01 0 0 1-1.654 1.798 2.01 2.01 0 0 0-1.618 1.565l-.435 2.055-.076.352c-.07.308-.131.494-.248.636l-.067.074q-.108.106-.243.177l-.085.037c-.205.076-.473.076-.949.076a.367.367 0 0 1-.367-.367V19.5a.75.75 0 0 0-1.5 0v2a.5.5 0 0 1-1 0v-2a.75.75 0 0 0-1.5 0v2a.5.5 0 0 1-1 0v-2a.75.75 0 0 0-1.5 0v2.133a.367.367 0 0 1-.367.367l-.36-.002c-.317-.005-.511-.026-.674-.111a1 1 0 0 1-.243-.177l-.067-.074c-.117-.142-.177-.328-.248-.636l-.076-.352-.435-2.055a2.01 2.01 0 0 0-1.468-1.532l-.15-.033a2.01 2.01 0 0 1-1.654-1.797L3 15.05V11a9 9 0 0 1 9-9m.491 10.55c-.104-.54-.878-.54-.982 0l-.694 3.605a.5.5 0 0 0 .492.595h1.386a.5.5 0 0 0 .492-.595zM8.5 8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5m7 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSkull;
