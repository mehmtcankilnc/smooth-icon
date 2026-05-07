import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCalendar = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.5 8.75a.5.5 0 0 1 .5.5V16c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L16 22H7.997c-2.65 0-4.058 0-4.947-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16V9.25a.5.5 0 0 1 .5-.5zM6 16.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-9-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-6-3a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M16.25 2a.75.75 0 0 1 .75.75V4h1c.93 0 1.395 0 1.776.103a3 3 0 0 1 2.122 2.12c.04.152.065.318.08.52a.48.48 0 0 1-.489.507H2.511a.48.48 0 0 1-.489-.507c.01-.139.025-.26.046-.372l.035-.147a3 3 0 0 1 1.93-2.064l.19-.057C4.606 4 5.07 4 6 4h1V2.75a.75.75 0 0 1 1.5 0V4h7V2.75a.75.75 0 0 1 .75-.75"
    />
  </Svg>
);
export default SvgCalendar;
