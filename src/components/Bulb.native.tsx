import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBulb = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.25 21.25a.75.75 0 0 1 0 1.5h-.5a.75.75 0 0 1 0-1.5zM13.25 19.25a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5zM7.642 3.773c2.598-2.364 6.118-2.364 8.717 0 1.569 1.428 2.367 3.595 2.39 5.686s-.729 4.239-2.436 5.559a5 5 0 0 1-.487.326c-.553.329-.932.798-1.04 1.315a1.7 1.7 0 0 0-.036.341v.75a.75.75 0 0 1-.75.75h-.5a.75.75 0 0 1-.75-.75V14H14a.75.75 0 0 0 0-1.5h-4a.75.75 0 0 0 0 1.5h1.25v3.75a.75.75 0 0 1-.75.75H10a.75.75 0 0 1-.75-.75V17q0-.173-.035-.341c-.109-.517-.488-.986-1.04-1.315a5 5 0 0 1-.487-.326c-1.708-1.32-2.46-3.468-2.437-5.559.024-2.09.822-4.258 2.391-5.686"
    />
  </Svg>
);
export default SvgBulb;
