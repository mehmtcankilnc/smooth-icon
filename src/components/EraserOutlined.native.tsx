import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgEraserOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.31 17.76a.71.71 0 0 1 1.002-.06c.294.26.32.708.06 1l-.942 1.062a.71.71 0 0 1-1.003.06.71.71 0 0 1-.06-1.001zM5.132 15.813a.71.71 0 1 1 0 1.417H3.71a.71.71 0 1 1 0-1.417z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.432 4.617c.593-.708 1.676-.824 2.418-.258l4.609 3.51a1.59 1.59 0 0 1 .27 2.306l-4.569 5.38q-.113.134-.234.258h6.364a.71.71 0 1 1 0 1.417h-9.711l-.023-.001a4.8 4.8 0 0 1-2.959-.973c-2.014-1.535-2.343-4.337-.734-6.259zm-3.418 6.258c-1.1 1.315-.875 3.233.504 4.283.58.441 1.271.656 1.96.662a1 1 0 0 1 .1-.007h.15a3.23 3.23 0 0 0 2.28-1.135l.153-.184-4.993-3.803zm4.916-5.417a.255.255 0 0 0-.346.038L9.089 9.593l4.993 3.803 3.494-4.098a.227.227 0 0 0-.038-.33z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgEraserOutlined;
