import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgQuestionMarkCircleOutlined = ({
  size = 24,
  ...props
}: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 17a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5M10.766 5.708a3.968 3.968 0 0 1 5.23 3.563c.04.82-.176 1.632-.616 2.324l-.175.252a3.97 3.97 0 0 1-2.455 1.517V15.5a.75.75 0 0 1-1.5 0V13q.001-.121.04-.23 0-.082.018-.165c.092-.4.497-.638.906-.668a2.48 2.48 0 0 0 .71-4.785l-.18-.061A2.48 2.48 0 0 0 9.676 8.7c-.127.39-.454.725-.864.72l-.077-.005c-.374-.044-.664-.366-.588-.743a3.97 3.97 0 0 1 2.618-2.965"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m0 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgQuestionMarkCircleOutlined;
