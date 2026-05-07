import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgEdit2 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M18.48 19.906a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5zM7.853 7.49a.5.5 0 0 1 .66-.291l.907.373 4.698 1.71.945.402a.5.5 0 0 1 .275.632l-2.368 6.506c-.27.743-.407 1.117-.63 1.437q-.095.135-.203.26c-.257.294-.592.52-1.25.963-1.708 1.15-2.562 1.725-3.367 1.575a2 2 0 0 1-.615-.224c-.713-.402-.999-1.392-1.567-3.37l-.145-.51c-.124-.45-.187-.74-.193-1.033l.001-.164q.003-.082.01-.165c.036-.39.171-.765.444-1.514zM12.031 2.512c.394.035.83.193 1.704.51.765.279 1.195.436 1.507.623l.127.082a3 3 0 0 1 1.28 2.52l-.011.199c-.035.392-.196.834-.512 1.704a.344.344 0 0 1-.466.195l-1.03-.473-4.697-1.71-1.274-.623a.1.1 0 0 1-.05-.125l.006-.017c.274-.754.43-1.18.614-1.49l.084-.127A3 3 0 0 1 11.83 2.5z"
    />
  </Svg>
);
export default SvgEdit2;
