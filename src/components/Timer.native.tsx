import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTimer = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M11.932 2c-.414.003-.722.368-.688.781l.006.041V5.4a.75.75 0 0 0 1.5 0V3.533a8.5 8.5 0 0 1 4.06 1.458l.296.214A8.5 8.5 0 0 1 20.154 9.6l.096.353A8.5 8.5 0 1 1 4.54 7.928l7.044 4.696a.75.75 0 1 0 .832-1.248l-7.5-5a1 1 0 0 0-.07-.042 1 1 0 0 0-.091-.085c-.325-.257-.8-.205-1.032.138a10 10 0 0 0-1.722 5.735l.014.43a10 10 0 0 0 2.306 5.854l.283.325a10 10 0 0 0 5.485 3.084l.423.074A10 10 0 1 0 12.023 2L12 2z"
    />
    <Path
      fill={props.color}
      d="M12 17a1 1 0 1 0 0 2 1 1 0 0 0 0-2M18 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2M6 11a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
    />
  </Svg>
);
export default SvgTimer;
