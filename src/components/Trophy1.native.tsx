import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTrophy1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 3.5c2.828 0 4.242 0 5.121.879.352.352.561.79.688 1.371H18a3.75 3.75 0 1 1 0 7.5h-.191c-.127.58-.336 1.019-.688 1.371-.797.797-2.035.87-4.371.877V19h3.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5h3.5v-3.501c-2.175-.006-3.398-.07-4.2-.723l-.171-.155c-.352-.352-.561-.79-.688-1.371H6a3.75 3.75 0 1 1 0-7.5h.19c.107-.49.272-.88.534-1.2l.155-.171C7.758 3.5 9.172 3.5 12 3.5M6 7.25a2.25 2.25 0 0 0 0 4.5h.027A57 57 0 0 1 6 9.5c0-.877.003-1.619.03-2.25zm11.973 0c.026.631.027 1.373.027 2.25s-.001 1.619-.027 2.25H18a2.25 2.25 0 0 0 0-4.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTrophy1;
