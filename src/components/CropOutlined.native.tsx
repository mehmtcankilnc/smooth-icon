import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCropOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M5.5 2.25a.75.75 0 0 1 .75.75v1.75h6.25c1.393 0 2.513-.002 3.392.116.9.121 1.657.38 2.26.983.601.602.86 1.36.982 2.26.118.878.116 1.998.116 3.391v6.25H21a.75.75 0 0 1 0 1.5h-1.75V21a.75.75 0 0 1-1.5 0v-1.75H11.5c-1.393 0-2.513.002-3.392-.116-.9-.121-1.657-.38-2.26-.983-.601-.602-.86-1.36-.982-2.26-.118-.878-.116-1.998-.116-3.391V6.25H3a.75.75 0 0 1 0-1.5h1.75V3a.75.75 0 0 1 .75-.75m.75 10.25c0 1.435.002 2.436.104 3.191.098.734.278 1.123.555 1.4s.666.457 1.4.555c.755.102 1.756.104 3.191.104h6.25V11.5c0-1.435-.002-2.436-.104-3.191-.098-.734-.278-1.123-.555-1.4s-.666-.457-1.4-.555c-.755-.102-1.756-.104-3.191-.104H6.25z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCropOutlined;
