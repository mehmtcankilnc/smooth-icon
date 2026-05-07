import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCubeOutlined1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="m18.954 9.419-6.094 4.118a.2.2 0 0 0-.087.165v7.563a.2.2 0 0 0 .312.166l6.64-4.49c.485-.33.775-.87.775-1.447V8.85a.2.2 0 0 0-.302-.172zM3.5 15.494c0 .576.29 1.117.775 1.446l6.64 4.491a.2.2 0 0 0 .313-.166v-7.567a.2.2 0 0 0-.088-.166L5.046 9.415l-1.244-.737a.2.2 0 0 0-.302.172zM12.459 2.15a.785.785 0 0 0-.899-.017l-7.102 4.8a.2.2 0 0 0 .008.336l1.163.705 6.262 4.233a.2.2 0 0 0 .224 0l6.256-4.229 1.176-.693a.2.2 0 0 0 .01-.338z"
    />
  </Svg>
);
export default SvgCubeOutlined1;
