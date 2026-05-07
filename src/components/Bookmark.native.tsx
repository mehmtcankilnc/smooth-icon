import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBookmark = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M19 15.799c0 2.861 0 4.293-.724 4.892-.269.224-.592.373-.937.432-.927.16-2.014-.772-4.187-2.635-.476-.408-.714-.613-.99-.658a1 1 0 0 0-.323 0c-.277.045-.515.25-.991.658-2.173 1.863-3.26 2.794-4.187 2.635a2 2 0 0 1-.937-.432C5 20.091 5 18.661 5 15.8V9c0-2.828 0-4.242.879-5.121S8.172 3 11 3h2c2.828 0 4.242 0 5.121.879S19 6.172 19 9z"
    />
  </Svg>
);
export default SvgBookmark;
