import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronLeftSquircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16 2c2.828 0 4.242 0 5.121.879l.155.17C22 3.94 22 5.35 22 8v8l-.002.996c-.012 2.178-.108 3.356-.877 4.125l-.17.155C20.06 22 18.65 22 16 22H8l-.996-.002c-2.178-.012-3.356-.108-4.125-.877s-.865-1.947-.877-4.125L2 16V8c0-2.828 0-4.242.879-5.121.769-.769 1.947-.865 4.125-.877L8 2zm-.959 3.48a.75.75 0 0 0-1.06-.021l-3.245 3.114-.495.477c-.47.457-.867.86-1.16 1.23-.407.512-.693 1.056-.693 1.72s.286 1.208.692 1.72c.388.49.954 1.031 1.634 1.684l.022.023 3.244 3.114a.75.75 0 0 0 1.04-1.082l-3.245-3.114c-.721-.693-1.206-1.161-1.52-1.557-.3-.379-.367-.6-.367-.788s.067-.41.367-.788c.314-.396.799-.864 1.52-1.557l3.245-3.114a.75.75 0 0 0 .021-1.06"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronLeftSquircle;
