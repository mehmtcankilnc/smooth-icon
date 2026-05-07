import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSkullOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M11.509 12.55c.104-.54.878-.54.982 0l.694 3.605a.5.5 0 0 1-.492.595h-1.386a.5.5 0 0 1-.492-.595z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M8.5 8a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2M15.5 8a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m0 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2a9 9 0 0 1 9 9v4.05l-.008.18a2.01 2.01 0 0 1-1.654 1.798 2.01 2.01 0 0 0-1.618 1.565l-.435 2.055-.076.352c-.07.308-.131.494-.248.636l-.067.074q-.108.106-.243.177l-.085.037c-.205.076-.473.076-.949.076H8.383l-.36-.002c-.317-.005-.511-.026-.674-.111a1 1 0 0 1-.243-.177l-.067-.074c-.117-.142-.177-.328-.248-.636l-.076-.352-.435-2.055a2.01 2.01 0 0 0-1.468-1.532l-.15-.033a2.01 2.01 0 0 1-1.654-1.797L3 15.05V11a9 9 0 0 1 9-9m0 1.5A7.5 7.5 0 0 0 4.5 11v4.05c0 .247.178.458.42.5a3.51 3.51 0 0 1 2.828 2.732l.434 2.055.035.162.166.001h.367v-1a.75.75 0 0 1 1.5 0v1h1v-1a.75.75 0 0 1 1.5 0v1h1v-1a.75.75 0 0 1 1.5 0v1h.367l.165-.001q.017-.073.036-.162l.434-2.055a3.51 3.51 0 0 1 2.827-2.731.51.51 0 0 0 .421-.501V11A7.5 7.5 0 0 0 12 3.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSkullOutlined;
