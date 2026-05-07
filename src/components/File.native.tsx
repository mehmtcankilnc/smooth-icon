import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFile = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M20 16c0 2.828 0 4.242-.879 5.121S16.828 22 14 22H9.997c-2.65 0-4.058 0-4.947-.724l-.171-.155C4 20.242 4 18.828 4 16V7.997c0-2.65 0-4.058.724-4.947l.155-.171C5.758 2 7.172 2 10 2h3.515c.407 0 .735.33.735.738V6c0 .966.784 1.75 1.75 1.75h3.262c.407 0 .738.328.738.735z"
    />
    <Path
      fill={props.color}
      d="M19.772 6.095c.03.075-.027.155-.109.155H16a.25.25 0 0 1-.25-.25V2.337c0-.082.08-.14.155-.108.552.228.986.662 1.853 1.529l.484.484c.867.867 1.301 1.301 1.53 1.853"
    />
  </Svg>
);
export default SvgFile;
