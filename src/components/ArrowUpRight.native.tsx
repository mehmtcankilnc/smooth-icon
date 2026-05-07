import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowUpRight = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M11.512 4.668a.75.75 0 1 0-.121 1.495l.06-.748zm3.091 1.003.06-.748zm3.664 3.663.748-.06zm-.492 3.213a.75.75 0 1 0 1.495-.121l-.747.06zm-11.98 4.535a.75.75 0 0 0 1.06 1.061l-.53-.53zm11.667-9.546a.75.75 0 0 0-1.06-1.06l.53.53zm-6.01-2.12-.061.747 3.152.255.06-.747.06-.748-3.151-.255zm6.815 3.918-.748.061.256 3.152.748-.06.747-.061-.255-3.152zm-3.664-3.663-.06.747c.828.067 1.38.114 1.793.2.392.081.566.182.684.3l.53-.53.53-.531c-.402-.402-.892-.594-1.438-.708-.526-.11-1.188-.162-1.978-.226zm3.664 3.663.748-.06c-.065-.79-.117-1.452-.226-1.978-.114-.547-.306-1.037-.708-1.439l-.53.53-.531.53c.117.118.218.292.3.685.086.413.132.965.2 1.793zM6.325 17.613l.53.53L17.462 7.536l-.53-.53-.53-.53L5.794 17.082z"
    />
  </Svg>
);
export default SvgArrowUpRight;
