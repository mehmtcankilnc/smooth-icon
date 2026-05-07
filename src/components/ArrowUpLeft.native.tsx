import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowUpLeft = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M4.605 12.426a.75.75 0 1 0 1.495.12l-.747-.06zm1.003-3.092.748.061zm3.664-3.663-.06-.748h-.007zm3.212.492a.75.75 0 1 0-.12-1.495l.06.747zm-6.16.224.531.53zm2.948-.716.06.747h.007zm7.748 12.472a.75.75 0 0 0 1.06-1.06l-.53.53zM7.474 6.476a.75.75 0 0 0-1.06 1.06l.53-.53zm-2.121 6.01.747.06.256-3.151-.748-.06-.747-.061-.256 3.152zm3.919-6.815.06.747 3.152-.255-.06-.748-.06-.747-3.153.255zM5.608 9.334l.748.061c.067-.828.113-1.38.2-1.793.08-.393.182-.567.3-.684l-.531-.53-.53-.531c-.403.402-.595.892-.708 1.44-.11.525-.162 1.187-.226 1.977zm3.664-3.663-.067-.747zl.067.747zm0 0-.06-.748c-.79.064-1.452.116-1.978.226-.547.114-1.037.306-1.44.708l.53.53.531.53c.118-.117.292-.218.684-.3.413-.085.965-.132 1.794-.199zm8.278 11.942.53-.53L7.475 6.475l-.53.53-.53.53L17.02 18.143z"
    />
  </Svg>
);
export default SvgArrowUpLeft;
