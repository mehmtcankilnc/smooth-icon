import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPaletteOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M8 14a1 1 0 1 1 0 2 1 1 0 0 1 0-2M11 10a1 1 0 1 1 0 2 1 1 0 0 1 0-2M6.5 9a1 1 0 1 1 0 2 1 1 0 0 1 0-2M15 7a1 1 0 1 1 0 2 1 1 0 0 1 0-2M10 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10.049 2.192a10 10 0 0 1 10.266 4.252 10 10 0 0 1 1.659 4.86.75.75 0 0 1-.639.941l-4.8.549a4.25 4.25 0 0 0-3.74 3.74l-.55 4.801a.75.75 0 0 1-.94.638l-.054-.001a10 10 0 0 1-8.49-6.145l-.135-.344A10 10 0 0 1 4.672 5.195l.257-.266a10 10 0 0 1 4.759-2.657zm4.911 1.84a8.5 8.5 0 0 0-7.682 15.035 8.5 8.5 0 0 0 3.563 1.352l.463-4.056a5.75 5.75 0 0 1 5.06-5.06l4.056-.463a8.5 8.5 0 0 0-1.352-3.563l-.18-.257a8.5 8.5 0 0 0-3.635-2.872z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPaletteOutlined;
