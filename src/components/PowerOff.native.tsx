import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPowerOff = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.548 4.655c.129-.394.554-.613.937-.453l.321.143a9 9 0 0 1 3.867 3.453l.203.346a9 9 0 0 1 1.067 5.367l-.054.397a9 9 0 0 1-8.488 7.583L12 21.5a9 9 0 0 1-5.535-1.902l-.31-.254a9 9 0 0 1-1.83-11.546 9 9 0 0 1 4.19-3.596c.382-.16.807.059.936.453l.02.074a.81.81 0 0 1-.38.848l-.11.06a7.5 7.5 0 0 0-4.386 8.036l.06.328A7.5 7.5 0 0 0 12 19.997l.334-.008a7.5 7.5 0 0 0 7.07-6.316 7.5 7.5 0 0 0-.844-4.802l-.168-.288a7.5 7.5 0 0 0-3.374-2.945c-.38-.167-.598-.588-.47-.983"
    />
    <Path
      fill={props.color}
      d="M12 2.5a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 12 2.5"
    />
  </Svg>
);
export default SvgPowerOff;
