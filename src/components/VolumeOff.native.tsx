import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgVolumeOff = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.913 6.452c4.029-2.417 6.044-3.626 7.566-2.764C16 4.549 16 6.898 16 11.597v.805c0 4.698 0 7.048-1.521 7.91-1.522.861-3.537-.347-7.566-2.764l-.347-.208c-.182-.11-.274-.165-.369-.213a3 3 0 0 0-.426-.177c-.101-.033-.205-.058-.412-.11-1.034-.259-1.552-.388-1.958-.644a3 3 0 0 1-1.252-1.602C2 14.138 2 13.604 2 12.537v-1.074c0-1.067 0-1.6.15-2.057A3 3 0 0 1 3.4 7.804c.406-.256.924-.385 1.958-.644.207-.051.31-.077.412-.11q.22-.072.426-.177c.095-.048.187-.103.37-.213z"
    />
  </Svg>
);
export default SvgVolumeOff;
