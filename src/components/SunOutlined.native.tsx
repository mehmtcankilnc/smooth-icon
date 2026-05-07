import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSunOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 19a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0v-2A.75.75 0 0 1 12 19M5.99 16.95a.75.75 0 1 1 1.06 1.06l-1.414 1.415a.75.75 0 0 1-1.06-1.06zM16.95 16.95a.75.75 0 0 1 1.06 0l1.415 1.414a.75.75 0 0 1-1.06 1.06l-1.415-1.413a.75.75 0 0 1 0-1.06"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 6a6 6 0 1 1 0 12 6 6 0 0 1 0-12m0 1.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M4.25 11.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zM21.75 11.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5zM4.575 4.575a.75.75 0 0 1 1.06 0L7.05 5.99a.75.75 0 1 1-1.06 1.06L4.574 5.637a.75.75 0 0 1 0-1.06M18.364 4.575a.75.75 0 0 1 1.06 1.06L18.012 7.05a.75.75 0 1 1-1.06-1.06zM12 1.5a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0v-2A.75.75 0 0 1 12 1.5"
    />
  </Svg>
);
export default SvgSunOutlined;
