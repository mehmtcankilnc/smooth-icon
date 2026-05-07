import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPaw = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.305 11.166c2.59.15 3.06 2.569 3.97 3.555.94 1.017 4.698 2.544 3.29 5.596l-.07.14c-1.44 2.76-5.773 1-7.307.885l-.141-.007c-1.388 0-5.962 1.972-7.448-.878l-.069-.14c-1.364-2.956 2.119-4.481 3.193-5.499l.096-.097c.94-1.018 1.41-3.562 4.228-3.562zM1.825 8.23c1.1-1.193 2.886-1.192 3.986 0l1.33 1.438c1.1 1.192 1.1 3.126 0 4.318s-2.886 1.192-3.987 0l-1.329-1.44c-1.1-1.191-1.1-3.124 0-4.317M18.187 8.23c1.101-1.193 2.887-1.193 3.988 0 1.1 1.192 1.1 3.125 0 4.317l-1.33 1.44c-1.101 1.191-2.885 1.191-3.986 0-1.1-1.193-1.1-3.127 0-4.319zM12.047 2c1.556 0 2.819 1.367 2.82 3.053v2.035c0 1.686-1.264 3.054-2.82 3.054-1.557 0-2.819-1.368-2.819-3.054V5.053C9.228 3.367 10.49 2 12.047 2"
    />
  </Svg>
);
export default SvgPaw;
