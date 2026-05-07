import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSticker = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 2c5.523 0 10 4.477 10 10 0 .21-.183.37-.393.352l-1.114-.102a8.75 8.75 0 0 0-8.727 8.244v.991c0 .28-.231.508-.511.488C6.08 21.59 2 17.273 2 12 2 6.477 6.477 2 12 2"
    />
    <Path
      fill={props.color}
      d="M21.266 13.813a.48.48 0 0 1 .444.587 10.01 10.01 0 0 1-7.873 7.432.48.48 0 0 1-.562-.48v-.948a7.25 7.25 0 0 1 7.042-6.65z"
    />
  </Svg>
);
export default SvgSticker;
