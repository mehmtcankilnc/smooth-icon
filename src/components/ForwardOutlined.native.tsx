import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgForwardOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="m2.25 14.598.007.213c.144 2.114 2.403 3.418 4.305 2.486l.188-.1 4.5-2.6.007.215c.144 2.113 2.403 3.417 4.305 2.485l.188-.1 4.5-2.6c2-1.154 2-4.04 0-5.195l-4.5-2.598c-1.937-1.119-4.343.201-4.492 2.384l-.008.214-4.5-2.598c-2-1.155-4.5.289-4.5 2.598zm10.5-5.196a1.5 1.5 0 0 1 2.25-1.3l4.5 2.6c1 .576 1 2.02 0 2.597L15 15.897a1.5 1.5 0 0 1-2.25-1.3zm-9 0A1.5 1.5 0 0 1 6 8.102l4.5 2.6c1 .576 1 2.02 0 2.597L6 15.897a1.5 1.5 0 0 1-2.25-1.3z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgForwardOutlined;
