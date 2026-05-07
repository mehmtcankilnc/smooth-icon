import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPhone = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.621 2.527a3 3 0 0 1 2.25.664c.241.199.454.465.881.998l1.242 1.553a1.8 1.8 0 0 1-.133 2.397 1.8 1.8 0 0 0-.382 1.981l.026.059a6.32 6.32 0 0 0 3.316 3.316l.06.025a1.8 1.8 0 0 0 1.98-.381 1.8 1.8 0 0 1 2.397-.133l1.553 1.242c.533.426.8.64.998.88.517.63.757 1.442.664 2.25-.036.31-.144.634-.36 1.282l-.557 1.674A2.44 2.44 0 0 1 18.244 22C9.273 22 2 14.727 2 5.756c0-1.049.671-1.98 1.666-2.312l1.674-.557c.647-.216.971-.324 1.281-.36"
    />
  </Svg>
);
export default SvgPhone;
