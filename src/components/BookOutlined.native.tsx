import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBookOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M18.554 4.76c.776-.047 1.175.07 1.462.292.297.23.51.584.668 1.31.161.747.237 1.759.342 3.213.156 2.15.265 4.4.21 6.038-.026.747-.087 1.314-.172 1.676-.584-.155-1.232-.107-1.835.001-.793.143-1.673.423-2.534.715-.88.299-1.74.609-2.567.851-.83.244-1.55.394-2.128.394s-1.299-.15-2.128-.394c-.826-.242-1.687-.552-2.567-.851-.86-.292-1.74-.572-2.534-.715-.603-.108-1.252-.156-1.836 0-.085-.363-.145-.93-.17-1.677-.056-1.637.053-3.888.209-6.038.105-1.454.18-2.466.342-3.214.157-.725.37-1.079.668-1.31.287-.221.686-.338 1.462-.29.795.049 1.838.257 3.331.558 1.293.261 2.54.475 3.223.475s1.93-.214 3.223-.475c1.493-.3 2.536-.51 3.33-.558Z"
    />
  </Svg>
);
export default SvgBookOutlined;
