import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMessage2 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16 2c2.828 0 4.242 0 5.121.879S22 5.172 22 8v4c0 2.828 0 4.242-.879 5.121S18.828 18 16 18h-3.586c-.168 0-.253 0-.334.005l-.254.024a3 3 0 0 0-1.587.738L10 19l-2.424 2.424-.113.098a.925.925 0 0 1-1.451-.602L6 20.77V20a2 2 0 0 0-1.796-1.99l-.408-.02A2 2 0 0 1 2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2zM8.972 17.907l-.02.02c.102-.102.191-.192.285-.277-.088.08-.171.163-.265.257M7.5 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m4.5 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMessage2;
