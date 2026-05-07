import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFlash = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M10.59 6.056c2.148-2.405 3.22-3.607 3.913-3.24.692.366.301 1.93-.48 5.057l-.472 1.889c-.029.114-.043.171-.013.21s.089.038.206.038h2.277c1.921 0 2.882 0 3.147.591.264.592-.376 1.308-1.654 2.74l-4.128 4.624c-2.147 2.404-3.22 3.606-3.913 3.24s-.301-1.93.48-5.058l.473-1.888c.028-.114.043-.172.013-.21s-.089-.04-.207-.04H7.955c-1.92 0-2.88 0-3.146-.59-.264-.592.375-1.309 1.655-2.741z"
    />
  </Svg>
);
export default SvgFlash;
