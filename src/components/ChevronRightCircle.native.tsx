import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgChevronRightCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m-1.98 3.459a.75.75 0 0 0-1.04 1.082l3.245 3.114c.721.693 1.206 1.161 1.52 1.557.3.379.367.6.367.788s-.067.41-.367.788c-.314.396-.799.864-1.52 1.557L8.98 17.459a.75.75 0 0 0 1.04 1.082l3.244-3.114.022-.023c.68-.652 1.246-1.195 1.634-1.684.406-.512.692-1.056.692-1.72s-.286-1.208-.692-1.72c-.294-.37-.69-.773-1.161-1.23l-.495-.477z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgChevronRightCircle;
