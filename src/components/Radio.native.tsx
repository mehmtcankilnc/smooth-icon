import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRadio = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M16 14.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.5 11.75a.5.5 0 0 1 .5.5V16c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L16 22H7.997c-2.65 0-4.058 0-4.947-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16v-3.75a.5.5 0 0 1 .5-.5zM16 13a3 3 0 1 0 0 6 3 3 0 0 0 0-6M5.75 16.75a.75.75 0 0 0 0 1.5h4.5a.75.75 0 0 0 0-1.5zM6 13a1 1 0 1 0 0 2 1 1 0 0 0 0-2m4 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M18 2a.75.75 0 0 1 .75.75v3.271c.789.036 1.316.13 1.75.381A3 3 0 0 1 21.598 7.5c.3.52.376 1.172.395 2.247a.496.496 0 0 1-.497.503H2.504a.496.496 0 0 1-.497-.503c.018-.985.083-1.615.324-2.113l.071-.134a3 3 0 0 1 .931-.994l.167-.104c.522-.301 1.178-.377 2.263-.396L7 6h10l.25.001V2.75A.75.75 0 0 1 18 2"
    />
  </Svg>
);
export default SvgRadio;
