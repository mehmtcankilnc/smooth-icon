import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgForward = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M11.258 9.189c.148-2.183 2.555-3.503 4.492-2.385l4.5 2.599c2 1.154 2 4.04 0 5.195l-4.5 2.598-.188.101c-1.902.932-4.162-.373-4.305-2.485l-.007-.214-4.5 2.598-.188.101c-1.902.932-4.162-.373-4.305-2.485l-.007-.214V9.403c0-2.31 2.5-3.753 4.5-2.6l4.5 2.6z"
    />
  </Svg>
);
export default SvgForward;
