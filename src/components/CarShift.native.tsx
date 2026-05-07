import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCarShift = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M5 3a.75.75 0 0 0-.75.75v.397a1.999 1.999 0 0 0 .015 3.71A1 1 0 0 0 4.25 8v4c0 .414.336.75.75.75h5.147c.202.5.602.9 1.103 1.102v2.238q0 .028.003.055a2 2 0 0 0-.003 3.707v.398a.75.75 0 0 0 1.5 0v-.398a1.999 1.999 0 0 0-.002-3.707l.002-.055v-2.238c.5-.202.9-.601 1.104-1.102h3.293c.202.5.602.9 1.103 1.102v2.238q0 .028.003.055a2 2 0 0 0-.003 3.707v.398a.75.75 0 0 0 1.5 0v-.398a1.999 1.999 0 0 0-.002-3.707l.002-.055v-2.238a1.999 1.999 0 0 0 0-3.706V8a1 1 0 0 0-.014-.143 1.998 1.998 0 0 0 .014-3.71V3.75a.75.75 0 0 0-1.5 0v.397a1.999 1.999 0 0 0 .015 3.71A1 1 0 0 0 18.25 8v2.146c-.501.203-.9.603-1.104 1.104h-3.293a2 2 0 0 0-1.103-1.104V8a1 1 0 0 0-.014-.143 1.998 1.998 0 0 0 .014-3.71V3.75a.75.75 0 0 0-1.5 0v.397a1.999 1.999 0 0 0 .015 3.71A1 1 0 0 0 11.25 8v2.146c-.501.203-.9.603-1.104 1.104H5.75V8a1 1 0 0 0-.014-.143 1.998 1.998 0 0 0 .014-3.71V3.75A.75.75 0 0 0 5 3"
    />
  </Svg>
);
export default SvgCarShift;
