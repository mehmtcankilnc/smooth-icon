import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCamera = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M12 10a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13.197 4c.715 0 1.072 0 1.393.112a2 2 0 0 1 .545.291c.27.205.469.502.865 1.097l.27.406c.132.198.199.297.271.383a2 2 0 0 0 1.306.698c.111.013.23.013.467.013.637 0 .956 0 1.221.048a3 3 0 0 1 2.417 2.417c.048.265.048.584.048 1.22V14c0 2.828 0 4.242-.879 5.121S18.828 20 16 20H8c-2.652 0-4.06 0-4.95-.724l-.171-.155C2 18.242 2 16.828 2 14v-3.315c0-.477 0-.776.02-1.007l.028-.213a3 3 0 0 1 2.19-2.366l.227-.051c.132-.024.278-.036.47-.042L5.686 7c.238 0 .357 0 .468-.013A2 2 0 0 0 7.33 6.43l.13-.14c.036-.043.071-.09.113-.15l.157-.233L8 5.5c.396-.595.594-.892.865-1.097a2 2 0 0 1 .4-.234l.145-.057C9.73 4 10.088 4 10.803 4zM12 8.5a4 4 0 1 0 0 8 4 4 0 0 0 0-8"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCamera;
