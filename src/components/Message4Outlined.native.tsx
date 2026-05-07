import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMessage4Outlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.25 13.25a.75.75 0 0 1 0 1.5h-7.5a.75.75 0 0 1 0-1.5zM16.25 9.25a.75.75 0 0 1 0 1.5H11a.75.75 0 0 1 0-1.5z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M7.793 4.044a9 9 0 0 1 5.836-.896l.395.083a9 9 0 0 1 5 3.142l.245.32A9 9 0 0 1 7.417 19.745l-3.393-.376a1.75 1.75 0 0 1-1.514-2.12l.718-3.235-.012-.055a9 9 0 0 1 4.577-9.915m5.893.651a7.5 7.5 0 0 0-4.89.527l-.301.15a7.5 7.5 0 0 0-3.773 8.426l.002.02c.028.11.034.227.008.345l-.758 3.412a.25.25 0 0 0 .216.303l3.392.376q.015 0 .028.004c.117 0 .236.022.348.07l.111.057a7.5 7.5 0 0 0 4.1 1.11l.29-.013a7.5 7.5 0 0 0 4.784-2.125l.237-.24a7.5 7.5 0 0 0 1.99-4.497l.021-.336a7.498 7.498 0 0 0-5.805-7.589"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMessage4Outlined;
