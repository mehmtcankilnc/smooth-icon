import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDrop = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.18 1.505c.543.047.964.432 1.271.759.363.386.795.951 1.323 1.64.669.873 1.345 1.67 2.015 2.5.66.817 1.298 1.649 1.836 2.534 1.09 1.793 1.76 3.801 1.443 6.404a.7.7 0 0 1-.05.184l-.013.124a8 8 0 0 1-2.275 4.612l-.285.27a8 8 0 0 1-2.31 1.463l-.368.142a8 8 0 0 1-2.694.468l-.393-.01A8 8 0 0 1 6.7 20.532l-.285-.27a8 8 0 0 1-1.574-2.237l-.16-.359a8 8 0 0 1-.54-2.016l-.034-.296-.002-.03a1 1 0 0 1-.027-.127c-.318-2.545.354-4.527 1.44-6.302.535-.876 1.172-1.704 1.83-2.516.67-.826 1.344-1.619 2.012-2.485.53-.687.963-1.25 1.327-1.634.329-.347.787-.76 1.383-.76z"
    />
  </Svg>
);
export default SvgDrop;
