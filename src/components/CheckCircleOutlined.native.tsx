import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCheckCircleOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M17.963 7.41a.75.75 0 0 1 .127 1.053l-6.278 7.991a1.75 1.75 0 0 1-2.761-.012l-3.145-4.07a.75.75 0 0 1 1.188-.917l3.143 4.07c.1.13.294.13.395.002l6.278-7.99a.75.75 0 0 1 1.053-.127"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10m0-1.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCheckCircleOutlined;
