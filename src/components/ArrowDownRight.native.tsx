import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowDownRight = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M19.27 11.574a.75.75 0 1 0-1.495-.12l.748.06zm-1.003 3.092.748.06zm-3.664 3.663.06.748zm-3.212-.492a.75.75 0 1 0 .121 1.495l-.06-.747zM6.855 5.857a.75.75 0 0 0-1.06 1.06l.53-.53zm9.546 11.667a.75.75 0 1 0 1.06-1.06l-.53.53zm2.122-6.01-.748-.06-.256 3.151.748.06.748.061.255-3.152zm-3.92 6.815-.06-.747-3.152.255.06.748.061.747 3.152-.255zm3.664-3.663-.748-.06c-.067.827-.113 1.38-.199 1.792-.082.393-.183.567-.3.684l.53.53.53.531c.403-.402.595-.893.709-1.439.11-.526.161-1.188.226-1.978zm-3.664 3.663.06.748c.79-.064 1.453-.116 1.979-.226.546-.114 1.036-.306 1.439-.708l-.53-.53-.531-.53c-.118.117-.292.218-.684.3-.413.085-.965.132-1.793.199zM6.325 6.387l-.53.53L16.4 17.525l.53-.53.53-.53L6.856 5.857z"
    />
  </Svg>
);
export default SvgArrowDownRight;
