import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMessage2Outlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M7.5 8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M12 8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3M16.5 8.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16 2c2.828 0 4.242 0 5.121.879S22 5.172 22 8v4c0 2.828 0 4.242-.879 5.121S18.828 18 16 18h-3.586c-.168 0-.253 0-.334.005l-.254.024a3 3 0 0 0-1.587.738L10 19l-2.424 2.424-.113.098a.925.925 0 0 1-1.451-.602L6 20.77V20a2 2 0 0 0-1.796-1.99l-.408-.02A2 2 0 0 1 2 16V8c0-2.652 0-4.06.724-4.95l.155-.171C3.758 2 5.172 2 8 2zM8 3.5c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C3.503 5.601 3.5 6.542 3.5 8v8a.5.5 0 0 0 .5.5 3.5 3.5 0 0 1 3.452 2.926L8.94 17.94c.108-.108.2-.202.298-.29l.147-.125a4.5 4.5 0 0 1 2.615-1.018c.131-.007.263-.007.415-.007H16c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.634.097-3.091V8c0-1.457-.003-2.398-.097-3.092-.087-.65-.228-.854-.342-.969s-.319-.255-.97-.342C18.399 3.503 17.457 3.5 16 3.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMessage2Outlined;
