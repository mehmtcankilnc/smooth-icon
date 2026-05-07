import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgEye = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M13.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.685 10.818a2 2 0 0 1 0 2.365l-.095.116c-.108.121-.262.265-.508.494l-.941.881-.411.366a11.34 11.34 0 0 1-5.246 2.496l-.2.038-.568.092a12.4 12.4 0 0 1-3.432 0l-.567-.092-.201-.039a11.3 11.3 0 0 1-3.456-1.253l-.455-.269a11.3 11.3 0 0 1-1.746-1.339l-.941-.88c-.245-.23-.4-.374-.508-.495l-.095-.116a2 2 0 0 1-.09-2.23l.09-.135a2 2 0 0 1 .22-.247l.383-.364.941-.88q.605-.566 1.286-1.037l.46-.302a11.3 11.3 0 0 1 3.394-1.413l.517-.11.2-.038a12.4 12.4 0 0 1 4.567 0l.201.038a11.33 11.33 0 0 1 5.657 2.861l.941.881c.328.307.492.46.603.61M15 12a3 3 0 1 0-6 0 3 3 0 0 0 6 0"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgEye;
