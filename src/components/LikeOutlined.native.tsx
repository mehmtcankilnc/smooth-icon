import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLikeOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12.36 3a2.14 2.14 0 0 1 2.11 2.492l-.23 1.381A1.826 1.826 0 0 0 16.041 9h.363a3.635 3.635 0 0 1 3.548 4.423l-.436 1.966c-.236 1.058-.384 1.773-.739 2.342a3.75 3.75 0 0 1-1.94 1.557c-.633.223-1.362.212-2.446.212H8.663a2.5 2.5 0 0 1-4.65-.994L4 18.25v-9a2.5 2.5 0 0 1 4.593-1.364l1.852-3.703A2.14 2.14 0 0 1 12.36 3M6.5 8.25a1 1 0 0 0-1 1v9a1 1 0 1 0 2 0v-9a1 1 0 0 0-1-1m5.86-3.75a.64.64 0 0 0-.574.354l-2.615 5.231a.8.8 0 0 1-.171.22V18h5.39c1.203 0 1.617-.01 1.95-.127.483-.17.893-.5 1.164-.934.186-.3.286-.702.547-1.876l.437-1.966a2.135 2.135 0 0 0-2.084-2.597h-.363a3.327 3.327 0 0 1-3.281-3.873l.23-1.382a.64.64 0 0 0-.63-.745"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgLikeOutlined;
