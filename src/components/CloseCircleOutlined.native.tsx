import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCloseCircleOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.958 15.898a.75.75 0 0 1-1.06 1.06l-3.946-3.945-3.945 3.945a.751.751 0 0 1-1.062-1.06l3.947-3.946-3.947-3.946a.75.75 0 0 1 1.062-1.06l3.945 3.945 3.946-3.945a.75.75 0 1 1 1.06 1.06l-3.945 3.946z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10m0-1.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCloseCircleOutlined;
