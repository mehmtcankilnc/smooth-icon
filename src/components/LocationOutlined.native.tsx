import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLocationOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 6.487c1.657 0 3 1.34 3 2.992a2.996 2.996 0 0 1-3 2.992c-1.657 0-3-1.34-3-2.992a2.996 2.996 0 0 1 3-2.992m0 1.496c-.828 0-1.5.67-1.5 1.496 0 .827.672 1.496 1.5 1.496s1.5-.67 1.5-1.496-.672-1.496-1.5-1.496"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M4.748 5.42C7.521.193 16.48.193 19.252 5.42c2.444 4.608-1.63 11.12-4.594 14.923l-.395.506c-.871 1.1-1.407 1.651-2.263 1.651l-.179-.009c-.755-.073-1.275-.62-2.084-1.642l-.395-.506C6.379 16.54 2.304 10.029 4.748 5.42M12 2.996c-2.541 0-4.868 1.13-5.926 3.125-.91 1.718-.69 3.969.334 6.503 1.008 2.493 2.673 4.945 4.118 6.801.595.763.92 1.173 1.199 1.421.2.18.244.158.275.158s.074.022.275-.158c.278-.248.604-.658 1.199-1.421 1.445-1.856 3.11-4.308 4.118-6.8 1.025-2.535 1.245-4.786.334-6.504C16.868 4.127 14.54 2.996 12 2.996"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgLocationOutlined;
