import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMoonOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M8.255 3.257c.065.072.127.235.112.679-.01.296-.053.645-.111 1.069-.057.413-.126.888-.175 1.391-.198 2.051-.068 4.693 2.404 7.166 2.473 2.472 5.115 2.601 7.165 2.404.503-.049.98-.118 1.392-.174.424-.058.773-.1 1.07-.11.442-.015.605.048.677.114-.009.062-.03.171-.095.334-.197.49-.744 1.406-2.209 2.871-2.086 2.086-5.383 2.348-9.721.824-.987-.346-1.774-.88-2.718-1.824-.945-.945-1.477-1.728-1.823-2.713-1.526-4.341-1.264-7.64.823-9.726 1.465-1.465 2.38-2.013 2.873-2.21.163-.065.273-.087.336-.095ZM20.844 15.87v.001l-.001-.002-.001-.003z"
    />
  </Svg>
);
export default SvgMoonOutlined;
