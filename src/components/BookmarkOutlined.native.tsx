import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBookmarkOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M11 3.75h2c1.435 0 2.436.002 3.191.104.734.098 1.123.278 1.4.555s.457.666.555 1.4c.102.755.104 1.756.104 3.191v6.799c0 1.45-.002 2.471-.086 3.209-.086.756-.242 1.003-.366 1.106-.168.14-.37.233-.586.27-.159.027-.449-.015-1.08-.442-.614-.416-1.39-1.08-2.491-2.023-.227-.195-.438-.376-.628-.51a1.75 1.75 0 0 0-.73-.32 1.8 1.8 0 0 0-.565 0 1.75 1.75 0 0 0-.73.32c-.191.134-.402.315-.629.51-1.1.944-1.877 1.607-2.492 2.023-.63.427-.92.47-1.079.442a1.25 1.25 0 0 1-.586-.27c-.124-.103-.28-.35-.366-1.106-.084-.738-.086-1.76-.086-3.21V9c0-1.435.002-2.436.104-3.191.098-.734.278-1.123.555-1.4s.666-.457 1.4-.555C8.564 3.752 9.565 3.75 11 3.75Z"
    />
  </Svg>
);
export default SvgBookmarkOutlined;
