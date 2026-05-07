import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPalette = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10.049 2.192a10 10 0 0 1 10.266 4.252 10 10 0 0 1 1.659 4.86q.015.054.021.111a.75.75 0 0 1-.66.83l-4.8.55a4.25 4.25 0 0 0-3.74 3.74l-.55 4.8a.75.75 0 0 1-.94.638l-.054-.001a10 10 0 0 1-8.49-6.145l-.135-.344A10 10 0 0 1 4.672 5.195l.257-.266a10 10 0 0 1 4.759-2.657zM8 14a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3-4a1 1 0 1 0 0 2 1 1 0 0 0 0-2M6.5 9a1 1 0 1 0 0 2 1 1 0 0 0 0-2M15 7a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPalette;
