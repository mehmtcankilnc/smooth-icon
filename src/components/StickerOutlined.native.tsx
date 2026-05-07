import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgStickerOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5A8.5 8.5 0 0 0 3.5 12c0 4.616 3.68 8.37 8.266 8.494a8.75 8.75 0 0 1 8.727-8.244q.006-.124.007-.25A8.5 8.5 0 0 0 12 3.5m8.317 10.254a7.25 7.25 0 0 0-7.042 6.65 8.51 8.51 0 0 0 7.042-6.65"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgStickerOutlined;
