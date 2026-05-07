import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgIdCardOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.603 16.505A1 1 0 0 1 15.5 18.5h-2a1 1 0 1 1 0-2h2zM14.5 14a1 1 0 1 1 0 2 1 1 0 0 1 0-2M13.25 5.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13 3c2.828 0 4.242 0 5.121.879S19 6.172 19 9v6c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L13 21h-2l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155c-.769-.769-.865-1.947-.877-4.125L5 15V9c0-2.652 0-4.06.724-4.95l.155-.171C6.758 3 8.172 3 11 3zm-2 1.5c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C6.503 6.601 6.5 7.542 6.5 9v6c0 1.456.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h2c1.457 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091V9c0-1.457-.003-2.398-.097-3.092-.087-.65-.228-.854-.342-.969s-.319-.255-.97-.342C15.399 4.503 14.457 4.5 13 4.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgIdCardOutlined;
