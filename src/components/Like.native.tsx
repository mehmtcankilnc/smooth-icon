import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLike = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.36 3a2.14 2.14 0 0 1 2.11 2.492l-.23 1.381A1.826 1.826 0 0 0 16.041 9h.363a3.635 3.635 0 0 1 3.548 4.423l-.436 1.966-.03.132c-.219.986-.369 1.665-.709 2.21a3.75 3.75 0 0 1-1.94 1.557c-.605.213-1.298.212-2.305.212h-4.311c-.597 0-.896 0-1.033-.108a.4.4 0 0 1-.08-.081C8.998 19.174 8.998 18.783 9 18v-7.694c.014-.911-.038-1.436-.226-1.976-.086-.248-.13-.373-.123-.474s.057-.2.157-.4l1.637-3.273A2.14 2.14 0 0 1 12.36 3M6.5 8.25a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1"
    />
  </Svg>
);
export default SvgLike;
