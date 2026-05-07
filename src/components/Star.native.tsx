import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgStar = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      stroke={props.color}
      strokeWidth={1.5}
      d="M10.412 5.209c.524-1.612 2.805-1.612 3.33 0l.428 1.32a3.25 3.25 0 0 0 3.09 2.245h1.388c1.695 0 2.4 2.17 1.029 3.166l-1.123.816a3.25 3.25 0 0 0-1.181 3.634l.43 1.319c.524 1.612-1.322 2.953-2.694 1.957l-1.123-.815a3.25 3.25 0 0 0-3.82 0l-1.122.815c-1.372.997-3.217-.345-2.693-1.957l.428-1.32a3.25 3.25 0 0 0-1.18-3.633l-1.122-.816c-1.372-.996-.667-3.166 1.028-3.166h1.388a3.25 3.25 0 0 0 3.09-2.245z"
    />
  </Svg>
);
export default SvgStar;
