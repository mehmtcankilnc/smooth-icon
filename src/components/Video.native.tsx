import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgVideo = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M8.25 10.268A.5.5 0 0 1 9 9.835l3 1.732a.5.5 0 0 1 0 .866l-3 1.732a.5.5 0 0 1-.75-.433z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M10.75 6c2.828 0 4.242 0 5.121.879.28.28.469.613.599 1.03.552-.218 1.024-.398 1.43-.513.56-.16 1.109-.237 1.65-.073.53.161.999.48 1.345.911.354.442.486.98.546 1.558.06.575.059 1.309.059 2.208s.001 1.633-.059 2.208c-.06.578-.192 1.116-.546 1.558a2.75 2.75 0 0 1-1.345.91c-.541.165-1.09.087-1.65-.071-.406-.116-.878-.297-1.43-.514-.13.416-.32.75-.599 1.03-.769.769-1.947.865-4.125.877L10.75 18h-2l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155C2.75 16.242 2.75 14.828 2.75 12c0-2.652 0-4.06.724-4.95l.155-.171C4.508 6 5.922 6 8.75 6zM9.624 8.469c-1.31-.642-2.874.307-2.874 1.799v3.464l.005.143c.1 1.455 1.703 2.335 2.995 1.589l3-1.732c1.333-.77 1.333-2.695 0-3.464l-3-1.732z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgVideo;
