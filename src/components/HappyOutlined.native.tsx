import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgHappyOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.414 14.531a.75.75 0 0 1 1.172.938l-.096.119c-2.302 2.877-6.678 2.877-8.98 0l-.096-.12a.75.75 0 0 1 1.172-.937l.096.12a4.25 4.25 0 0 0 6.636 0zM9 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2M15 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgHappyOutlined;
