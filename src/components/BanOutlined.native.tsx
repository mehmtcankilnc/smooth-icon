import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBanOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2M6.544 18.516A8.5 8.5 0 0 0 18.516 6.544zM12 3.5a8.5 8.5 0 0 0-6.517 13.955L17.455 5.483A8.46 8.46 0 0 0 12 3.5"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBanOutlined;
