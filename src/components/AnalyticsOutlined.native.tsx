import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgAnalyticsOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M20.5 6.5a2 2 0 1 1-.822 3.821l-3.357 3.357a2 2 0 1 1-3.661.036l-2.343-2.39a2 2 0 0 1-1.64-.003l-3.356 3.357a2 2 0 1 1-1.085-1.036l3.406-3.406a2 2 0 1 1 3.715.004l2.366 2.416a2 2 0 0 1 1.513-.014l3.406-3.406A2 2 0 0 1 20.5 6.5M3.5 15a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m11-1a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m-5-5a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1m11-1a.5.5 0 1 0 0 1 .5.5 0 0 0 0-1"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgAnalyticsOutlined;
