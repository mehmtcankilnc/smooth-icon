import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgStopOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M8.5 3.25h7c1.435 0 2.436.002 3.191.104.734.098 1.123.278 1.4.555s.457.666.555 1.4c.102.755.104 1.756.104 3.191v7c0 1.435-.002 2.436-.104 3.191-.098.734-.278 1.123-.555 1.4s-.666.457-1.4.555c-.755.102-1.756.104-3.191.104h-7c-1.435 0-2.436-.002-3.191-.104-.734-.098-1.123-.278-1.4-.555s-.457-.666-.555-1.4c-.102-.755-.104-1.756-.104-3.191v-7c0-1.435.002-2.436.104-3.191.098-.734.278-1.123.555-1.4s.666-.457 1.4-.555c.755-.102 1.756-.104 3.191-.104Z"
    />
  </Svg>
);
export default SvgStopOutlined;
