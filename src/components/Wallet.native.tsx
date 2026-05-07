import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgWallet = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M15.256 3.01a3.76 3.76 0 0 1 2.913 1.8c.11.185.2.39.293.637 1.28.067 2.084.261 2.66.82.601.584.79 1.412.85 2.76a.493.493 0 0 1-.495.51H16.25c-1.657 0-3 1.304-3 2.912s1.343 2.912 3 2.912h5.202c.284 0 .513.237.49.52-.085 1.062-.296 1.757-.82 2.266-.77.746-1.949.84-4.126.85L16 19H7.999c-2.65 0-4.06 0-4.95-.702l-.17-.15c-.769-.747-.865-1.892-.877-4.005L2 13.178v-1.943c0-2.572 0-3.94.724-4.803l.155-.166.032-.029.02-.018c.505-1.218 1.66-2.09 3.03-2.244l7.812-.874.072-.008c.61-.069 1.026-.116 1.41-.082m-.133 1.45c-.21-.017-.46.006-1.179.087l-7.81.875-.022.003-.017.003A78 78 0 0 1 8 5.413h8.788a2.26 2.26 0 0 0-1.665-.952"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.758 10.994c.134 0 .242.108.242.242v2.17a.5.5 0 0 1-.499.5H16.25c-.828 0-1.5-.653-1.5-1.457s.672-1.455 1.5-1.455zm-5.008.728a.74.74 0 0 0-.75.727.74.74 0 0 0 .75.729h1.5a.74.74 0 0 0 .75-.729.74.74 0 0 0-.75-.727z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgWallet;
