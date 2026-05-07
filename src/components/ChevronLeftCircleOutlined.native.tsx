import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronLeftCircleOutlined = ({
  size = 24,
  ...props
}: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.041 5.48a.75.75 0 0 0-1.06-.021l-3.245 3.114-.495.477c-.47.457-.867.86-1.16 1.23-.407.512-.693 1.056-.693 1.72s.286 1.208.692 1.72c.392.495.966 1.044 1.656 1.707l3.244 3.114a.75.75 0 0 0 1.04-1.082l-3.245-3.114c-.721-.693-1.206-1.161-1.52-1.557-.3-.379-.367-.6-.367-.788s.067-.41.367-.788c.314-.396.799-.864 1.52-1.557l3.245-3.114a.75.75 0 0 0 .021-1.06"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2m0 1.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronLeftCircleOutlined;
