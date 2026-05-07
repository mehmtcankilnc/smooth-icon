import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDisplay = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.108 3.5c2.564 0 3.846 0 4.701.769.856.768.992 2.043 1.265 4.591l.215 2c.332 3.1.497 4.65-.397 5.645-.782.87-2.072.98-4.471.993l-1.098.002H12.75v1.25h3.5a.75.75 0 1 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5h3.5V17.5H8.677c-2.922 0-4.475 0-5.394-.82l-.176-.175c-.894-.995-.728-2.545-.396-5.645l.215-2c.256-2.389.392-3.658 1.112-4.441l.152-.15c.749-.673 1.824-.757 3.798-.767l.904-.002z"
    />
  </Svg>
);
export default SvgDisplay;
