import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCloseCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-5.042 4.958a.75.75 0 0 0 0-1.06l-3.945-3.946 3.945-3.945a.75.75 0 0 0-1.06-1.06l-3.946 3.944-3.945-3.946a.751.751 0 0 0-1.062 1.06l3.947 3.947-3.947 3.946a.75.75 0 0 0 1.062 1.06l3.945-3.945 3.946 3.945a.75.75 0 0 0 1.06 0"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCloseCircle;
