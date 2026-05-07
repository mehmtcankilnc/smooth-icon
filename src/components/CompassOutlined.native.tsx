import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCompassOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M14.783 7.917c.926-.37 1.39-.555 1.622-.322s.048.696-.322 1.622l-1.643 4.108c-.157.392-.235.59-.38.735l-.058.051c-.14.115-.334.191-.677.329l-4.108 1.643-.612.24c-.532.197-.835.257-1.01.082l-.04-.046c-.125-.18-.058-.477.123-.965l.239-.61 1.644-4.11c.156-.391.234-.588.38-.734.108-.108.246-.18.473-.274l.26-.105zm-3.55 3.036-.2.08-.08.2-1.21 3.024 3.025-1.21.198-.081q.033-.08.08-.198l1.21-3.025z"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCompassOutlined;
