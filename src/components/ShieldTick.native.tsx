import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgShieldTick = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12.08 3c.97 0 3.815 3.285 7.628 2.581l.372-.081c3.993-.998 1.01 6.972 1 7l-.317.697c-.503 1.108-.755 1.661-1.053 2.175a12 12 0 0 1-3.676 3.932 12 12 0 0 1-.833.507l-1.265.69c-.421.226-.633.34-.845.416l-.248.077a3 3 0 0 1-1.525 0l-.248-.077c-.213-.076-.424-.19-.845-.416-.803-.433-1.305-.703-1.714-.951l-.385-.245a12 12 0 0 1-3.5-3.64l-.176-.293c-.298-.514-.55-1.067-1.053-2.175L3.08 12.5s-3-8 1-7 7-2.5 8-2.5m3.359 6.39a.75.75 0 0 0-1.047.172l-3.243 4.517-1.535-2.176a.751.751 0 0 0-1.227.865l1.716 2.431a1.267 1.267 0 0 0 2.083.009l3.425-4.771a.75.75 0 0 0-.172-1.047"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgShieldTick;
