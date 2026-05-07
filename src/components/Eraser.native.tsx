import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgEraser = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.31 17.76a.71.71 0 0 1 1.003-.06c.293.26.32.707.06 1l-.943 1.062a.71.71 0 1 1-1.063-.941zM5.132 15.813a.709.709 0 1 1 0 1.417H3.71a.71.71 0 1 1 0-1.417zM6.862 9.997a.34.34 0 0 1 .482-.034l.824.728 4.993 3.803.975.795a.19.19 0 0 1 .024.267q-.113.134-.234.257h6.363a.71.71 0 1 1 0 1.417h-9.723l-.01-.002a4.8 4.8 0 0 1-2.96-.972c-2.013-1.535-2.342-4.337-.734-6.259"
    />
    <Path
      fill={props.color}
      d="M11.432 4.617c.592-.708 1.676-.824 2.419-.259l4.608 3.511c.742.565.863 1.599.27 2.307l-3.2 3.768a.5.5 0 0 1-.698.064l-.749-.612-4.993-3.803-.708-.627a.5.5 0 0 1-.05-.698z"
    />
  </Svg>
);
export default SvgEraser;
