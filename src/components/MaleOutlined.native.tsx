import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMaleOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M17.12 3.001a16 16 0 0 1 1.26.064c.36.033.757.084 1.11.165.175.041.356.093.523.162.157.064.355.165.517.328.163.162.264.359.328.516.07.167.12.35.162.526.08.352.132.75.165 1.108a17 17 0 0 1 .065 1.346v.034a.75.75 0 1 1-1.5-.001v-.021l-.001-.076a16 16 0 0 0-.059-1.147q-.016-.176-.039-.346l-4.2 4.2a7 7 0 1 1-1.06-1.06l4.199-4.2q-.17-.023-.346-.04a15 15 0 0 0-.87-.052c-.115-.004-.21-.005-.275-.006l-.076-.001H17l-.076-.004A.75.75 0 0 1 17 3.001L17.003 3h.03zM10 8.75a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMaleOutlined;
