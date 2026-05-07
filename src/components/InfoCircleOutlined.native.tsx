import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgInfoCircleOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.64 16.11a.75.75 0 0 1-.248 1.03q-.237.145-.436.261c-.68.4-1.42.334-1.963-.116-.497-.412-.743-1.07-.743-1.73V11.75a.2.2 0 0 0-.014-.077c-.24.09-.513.223-.786.428a.75.75 0 0 1-.9-1.2 4.6 4.6 0 0 1 1.223-.658 1.42 1.42 0 0 1 1.424.263c.356.307.553.767.553 1.244v3.806c0 .317.12.507.2.574.035.028.06.035.075.036.017.001.072 0 .171-.058q.184-.107.412-.248a.75.75 0 0 1 1.032.25M13.25 7.75a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10m0-1.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgInfoCircleOutlined;
