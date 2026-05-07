import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgInfinite = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.218 7.061a5 5 0 0 1 5.253 2.7c.185.371-.035.797-.429.926l-.074.02c-.371.08-.75-.136-.945-.472a3.5 3.5 0 0 0-1.012-1.1l-.182-.12a3.5 3.5 0 0 0-4.49.711l-.192.247A3.5 3.5 0 0 0 3.5 12l.014.31a3.502 3.502 0 0 0 5.315 2.674 3.5 3.5 0 0 0 .966-.883l2.793-4.449a5 5 0 0 1 1.8-1.916A5 5 0 0 1 22 12l-.005.223a5 5 0 0 1-1.193 3.024l-.149.166a5 5 0 0 1-2.87 1.525l-.222.03a5 5 0 0 1-5.032-2.73c-.185-.37.035-.797.429-.925s.81.094 1.02.452a3.5 3.5 0 0 0 5.683.508 3.5 3.5 0 0 0 .825-1.963L20.5 12a3.5 3.5 0 0 0-.648-2.027l-.19-.247a3.5 3.5 0 0 0-4.491-.71l-.182.119c-.298.21-.56.464-.778.752l-.006.011-2.789 4.439a5 5 0 0 1-1.804 1.927 5 5 0 0 1-3.174.705l-.22-.03a5 5 0 0 1-2.871-1.526l-.149-.166a5 5 0 0 1-1.193-3.024L2 12A5 5 0 0 1 6.218 7.06"
    />
  </Svg>
);
export default SvgInfinite;
