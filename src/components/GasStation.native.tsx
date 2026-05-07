import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgGasStation = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M19.17 2.915a.75.75 0 0 0-1.34.67l.834 1.669a2.498 2.498 0 1 0 1.086 4.786V17a1 1 0 1 1-2 0v-2.75a2.75 2.75 0 0 0-2.25-2.703V9.25c0-2.828 0-4.242-.879-5.121S12.328 3.25 9.5 3.25s-4.242 0-5.121.879l-.155.17C3.5 5.19 3.5 6.6 3.5 9.25v6l.002.996c.012 2.178.108 3.356.877 4.125l.17.155c.89.724 2.3.724 4.951.724 2.828 0 4.242 0 5.121-.879s.879-2.293.879-5.121v-2.145c.441.192.75.633.75 1.145V17a2.5 2.5 0 0 0 5 0V8.194q-.001-.192-.004-.361.003-.042.004-.083-.002-.16-.021-.315a2.5 2.5 0 0 0-.052-.345c-.078-.331-.234-.63-.429-1.02zM9.5 4.75c1.457 0 2.398.003 3.092.097.65.087.854.228.968.342.115.115.256.319.343.97.094.693.097 1.635.097 3.091v.25H5v-.25c0-1.456.003-2.398.097-3.092.087-.65.228-.854.342-.969s.319-.255.97-.342c.693-.094 1.634-.097 3.091-.097"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgGasStation;
