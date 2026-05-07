import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgResize = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M13.187 3.253a.75.75 0 0 0-.122 1.494l3.152.256c.786.064 1.322.11 1.728.188L7.469 15.667l-.014.017-2.263 2.263c-.078-.406-.125-.943-.189-1.729l-.255-3.152a.75.75 0 0 0-1.496.121l.256 3.152c.064.79.116 1.452.226 1.978.114.546.306 1.037.708 1.44.402.401.893.592 1.44.706.525.11 1.187.163 1.977.227l3.151.255a.75.75 0 0 0 .122-1.494l-3.152-.256c-.785-.064-1.322-.11-1.728-.188L16.728 8.531l.016-.018 2.261-2.262c.078.406.125.943.189 1.729l.256 3.152a.75.75 0 0 0 1.495-.12l-.256-3.153c-.064-.79-.116-1.452-.226-1.978-.113-.546-.305-1.037-.708-1.44-.402-.401-.893-.592-1.44-.706-.525-.11-1.187-.163-1.977-.227z"
    />
  </Svg>
);
export default SvgResize;
