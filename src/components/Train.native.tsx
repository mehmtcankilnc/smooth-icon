import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgTrain = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M12 12.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11 2.5c-2.828 0-4.242 0-5.121.879l-.155.17C5 4.44 5 5.85 5 8.5v4.879l.002.574c.005.506.027.825.113 1.127l.052.164q.086.244.212.472l.081.136c.145.223.34.44.636.74L6.5 17c.612.612.918.917 1.284 1.121l.154.08.021.009-1.583 2.374a.75.75 0 1 0 1.248.832l.444-.666h7.864l.444.666a.75.75 0 1 0 1.248-.832l-.667-1-.915-1.375q.089-.041.174-.088c.366-.204.672-.51 1.284-1.121.612-.612.917-.918 1.121-1.284a3 3 0 0 0 .212-.472l.052-.164c.086-.302.108-.621.113-1.127L19 13.38V8.5c0-2.828 0-4.242-.879-5.121S15.828 2.5 13 2.5zm-.879 16h3.758l.553-.002.5.752H9.068l.501-.752q.243.002.552.002M12 11a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5m1-7c1.457 0 2.398.003 3.092.097.65.087.854.228.969.342s.255.319.342.97c.094.693.097 1.634.097 3.091v.25h-4.75V4zm-1.75 4.75H6.5V8.5c0-1.457.003-2.398.097-3.092.087-.65.228-.854.342-.969s.319-.255.97-.342C8.601 4.003 9.542 4 11 4h.25z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgTrain;
