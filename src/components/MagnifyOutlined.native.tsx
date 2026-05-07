import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMagnifyOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.03 15.97a.75.75 0 0 1 1.06 0l4.598 4.595a.751.751 0 0 1-1.061 1.062L16.03 17.03a.75.75 0 0 1 0-1.06M8.428 4.733c.353-.066.685.172.781.524l.017.077c.07.42-.219.809-.617.958a4 4 0 0 0-1.274.78l-.156.149a4 4 0 0 0-.908 1.444c-.143.4-.528.694-.949.63s-.715-.458-.593-.865l.105-.319A5.5 5.5 0 0 1 6.082 6.14l.244-.234a5.5 5.5 0 0 1 2.026-1.153z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16m0 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMagnifyOutlined;
