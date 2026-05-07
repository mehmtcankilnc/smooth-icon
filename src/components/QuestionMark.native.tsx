import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgQuestionMark = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 17a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M10.766 5.708a3.967 3.967 0 0 1 4.614 5.887l-.175.252a3.97 3.97 0 0 1-2.455 1.517V15.5a.75.75 0 0 1-1.5 0V13q.002-.121.04-.23 0-.082.018-.166c.093-.4.497-.637.906-.666a2.48 2.48 0 0 0 .711-4.786l-.182-.061A2.48 2.48 0 0 0 9.677 8.7c-.127.39-.454.725-.864.72l-.076-.005c-.375-.044-.665-.366-.588-.743a3.97 3.97 0 0 1 2.617-2.965"
    />
  </Svg>
);
export default SvgQuestionMark;
