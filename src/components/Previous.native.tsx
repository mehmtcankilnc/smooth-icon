import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPrevious = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.25 5.25A.75.75 0 0 1 7 6v12a.75.75 0 0 1-1.5 0V6a.75.75 0 0 1 .75-.75M14 6.804c2-1.155 4.5.289 4.5 2.598v5.196l-.007.213c-.143 2.114-2.403 3.418-4.304 2.486l-.189-.1-4.5-2.6c-2-1.154-2-4.04 0-5.195z"
    />
  </Svg>
);
export default SvgPrevious;
