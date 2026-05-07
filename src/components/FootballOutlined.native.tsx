import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFootballOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m-.914 12.469-1.798 2.247.454 3.178a.8.8 0 0 1-.016.296 8.5 8.5 0 0 0 4.547 0 .8.8 0 0 1-.015-.296l.453-3.178-1.797-2.247-.03-.042h-1.768zm-5.424 3.193a8.5 8.5 0 0 0 2.523 1.933l-.322-2.247zm10.153 1.933a8.5 8.5 0 0 0 2.522-1.933l-2.201-.314zM3.502 12.112a8.45 8.45 0 0 0 1.18 4.211.8.8 0 0 1 .212-.065l3.205-.458 1.815-2.269.023-.026-.465-1.432-2.515-1.257zm11.025-.038-.464 1.43q.012.014.023.027L15.9 15.8l3.206.458c.075.01.145.035.21.065a8.45 8.45 0 0 0 1.181-4.21l-3.455-1.297zm-3.618-.428.417 1.28h1.348l.416-1.28-1.09-.793zM8.633 4.193a8.5 8.5 0 0 0-2.417 1.58l1.383 3.688 2.23 1.115 1.423-1.033-.002-.043V6.81zm4.117 2.618V9.5l-.003.043 1.422 1.033L16.4 9.461l1.383-3.688a8.5 8.5 0 0 0-2.417-1.58zm5.215 2.75 2.392.897a8.45 8.45 0 0 0-1.45-3.41zM5.092 7.049a8.45 8.45 0 0 0-1.45 3.409l2.392-.897zM12 3.5q-.905.002-1.757.183L12 5.439l1.756-1.756A8.5 8.5 0 0 0 12 3.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFootballOutlined;
