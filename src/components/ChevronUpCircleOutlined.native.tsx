import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronUpCircleOutlined = ({
  size = 24,
  ...props
}: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M5.48 15.041a.75.75 0 0 1-.021-1.06l3.114-3.245.477-.495c.457-.47.86-.867 1.23-1.16.512-.407 1.056-.693 1.72-.693s1.208.286 1.72.692c.495.392 1.044.966 1.707 1.656l3.114 3.244a.75.75 0 0 1-1.082 1.04l-3.114-3.245c-.693-.721-1.161-1.206-1.557-1.52-.379-.3-.6-.367-.788-.367s-.41.067-.788.367c-.396.314-.864.799-1.557 1.52L6.541 15.02a.75.75 0 0 1-1.06.021"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12m1.5 0a8.5 8.5 0 1 0 17 0 8.5 8.5 0 0 0-17 0"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronUpCircleOutlined;
