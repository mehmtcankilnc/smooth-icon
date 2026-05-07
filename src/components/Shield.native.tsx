import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgShield = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12.08 3c1 0 4 3.5 8 2.5 3.994-.998 1.009 6.977 1 7l-.317.697c-.504 1.108-.755 1.661-1.053 2.175a12 12 0 0 1-3.676 3.932c-.492.332-1.028.62-2.1 1.197-.42.226-.63.34-.843.416a3 3 0 0 1-2.022 0c-.212-.076-.423-.19-.844-.416-1.07-.577-1.606-.865-2.099-1.196a12 12 0 0 1-3.676-3.933c-.298-.514-.55-1.067-1.053-2.175L3.08 12.5s-3-8 1-7 7-2.5 8-2.5"
    />
  </Svg>
);
export default SvgShield;
