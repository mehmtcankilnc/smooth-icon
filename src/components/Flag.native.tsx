import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFlag = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.288 3c2.524 0 3.787 0 4.317.62l.134.182c.123.189.206.4.245.622l.016.15c.017.662-.595 1.447-1.762 2.781l-.577.657c-.36.408-.541.612-.58.85a.8.8 0 0 0 0 .277c.039.237.22.441.58.85l.577.656c1.256 1.436 1.87 2.236 1.746 2.931-.039.222-.122.433-.245.622l-.134.182c-.53.62-1.793.62-4.317.62H9.292c-1.838 0-2.998-.002-3.792-.303v5.553a.75.75 0 0 1-1.5 0v-9.5l.002-.04Q4 10.312 4 9.858V8.143c0-2.425 0-3.637.775-4.39S6.798 3 9.292 3z"
    />
  </Svg>
);
export default SvgFlag;
