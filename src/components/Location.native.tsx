import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLocation = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M12 7.983c.828 0 1.5.67 1.5 1.496s-.672 1.496-1.5 1.496-1.5-.67-1.5-1.496.672-1.496 1.5-1.496"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M4.748 5.42C7.521.193 16.479.193 19.252 5.42c2.444 4.608-1.63 11.12-4.594 14.923l-.395.506c-.87 1.1-1.407 1.651-2.263 1.651l-.179-.008c-.755-.073-1.275-.621-2.084-1.643l-.395-.506C6.379 16.54 2.304 10.028 4.748 5.42M12 6.487c-1.657 0-3 1.34-3 2.992a2.996 2.996 0 0 0 3 2.992c1.657 0 3-1.34 3-2.992a2.997 2.997 0 0 0-3-2.992"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgLocation;
