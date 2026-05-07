import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFileOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10 22c-2.652 0-4.06 0-4.95-.724l-.171-.155C4 20.242 4 18.828 4 16V8c0-2.652 0-4.06.724-4.95l.155-.171C5.758 2 7.172 2 10 2h3.515c1.226 0 1.839 0 2.39.229.552.228.986.662 1.853 1.529l.484.484c.867.867 1.301 1.301 1.53 1.853.228.551.228 1.164.228 2.39V16c0 2.828 0 4.242-.879 5.121S16.828 22 14 22zm4-1.5c1.457 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091V8.485c0-.293-.002-.534-.005-.735H16A1.75 1.75 0 0 1 14.25 6V3.505a51 51 0 0 0-.735-.005H10c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C5.503 5.601 5.5 6.542 5.5 8v8c0 1.456.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097zm4.096-14.25a23 23 0 0 0-.914-.946l-.486-.486a23 23 0 0 0-.946-.913V6c0 .138.112.25.25.25z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFileOutlined;
