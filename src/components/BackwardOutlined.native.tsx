import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBackwardOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="m21.75 14.598-.007.213c-.143 2.114-2.403 3.418-4.304 2.486l-.189-.1-4.5-2.6-.007.215c-.143 2.113-2.403 3.417-4.304 2.485l-.189-.1-4.5-2.6c-2-1.154-2-4.04 0-5.195l4.5-2.598c1.938-1.119 4.344.201 4.492 2.384l.008.214 4.5-2.598c2-1.155 4.5.289 4.5 2.598zm-10.5-5.196A1.5 1.5 0 0 0 9 8.102l-4.5 2.6a1.5 1.5 0 0 0 0 2.597L9 15.897a1.5 1.5 0 0 0 2.25-1.3zm9 0a1.5 1.5 0 0 0-2.25-1.3l-4.5 2.6a1.5 1.5 0 0 0 0 2.597l4.5 2.598a1.5 1.5 0 0 0 2.25-1.3z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBackwardOutlined;
