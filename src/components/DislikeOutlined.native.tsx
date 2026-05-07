import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDislikeOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M6.5 3c1.025 0 1.904.617 2.29 1.5h5.6c1.085 0 1.814-.01 2.447.212a3.75 3.75 0 0 1 1.94 1.557c.355.57.503 1.284.739 2.342l.436 1.966A3.635 3.635 0 0 1 16.404 15h-.363a1.826 1.826 0 0 0-1.8 2.127l.229 1.38a2.14 2.14 0 0 1-4.025 1.31l-1.925-3.85A2.5 2.5 0 0 1 6.5 17a2.5 2.5 0 0 1-2.487-2.244L4 14.5v-9A2.5 2.5 0 0 1 6.5 3M9 13.693a.8.8 0 0 1 .17.222l2.616 5.232a.641.641 0 0 0 1.204-.392l-.23-1.382A3.327 3.327 0 0 1 16.04 13.5h.363a2.135 2.135 0 0 0 2.084-2.597l-.437-1.966c-.26-1.174-.36-1.576-.547-1.875a2.25 2.25 0 0 0-1.164-.935C16.007 6.01 15.593 6 14.39 6H9zM6.5 4.5a1 1 0 0 0-1 1v9a1 1 0 1 0 2 0v-9a1 1 0 0 0-1-1"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgDislikeOutlined;
