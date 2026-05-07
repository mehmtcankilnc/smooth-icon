import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgWatch = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M15.437 19.626a.1.1 0 0 1 .077.17l-.355.355a3.75 3.75 0 0 1-2.651 1.099h-2.016a3.75 3.75 0 0 1-2.651-1.099l-.355-.354a.1.1 0 0 1 .077-.171c3.004.183 4.826.183 7.874 0"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M6.755 5.44c3.65-.172 5.725-.184 9.49 0 .583.126 1.023.336 1.376.689.83.83.876 2.139.878 4.667a.7.7 0 0 1 .251-.046.75.75 0 0 1 .75.75V13a.75.75 0 0 1-.75.75.7.7 0 0 1-.251-.047c-.002 2.529-.047 3.838-.878 4.668-.368.368-.83.58-1.45.704-3.665.148-5.71.146-9.343.002-.527-.106-.94-.276-1.278-.55l-.171-.156c-.769-.769-.865-1.947-.877-4.125L4.5 13.25v-2.003c0-2.65 0-4.058.724-4.947l.155-.171c.353-.353.793-.563 1.376-.69M11.5 9a.75.75 0 0 0-.75.75v1.5c0 .966.784 1.75 1.75 1.75h.5a.75.75 0 0 0 0-1.5h-.5a.25.25 0 0 1-.25-.25v-1.5A.75.75 0 0 0 11.5 9"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M12.508 3a3.75 3.75 0 0 1 2.651 1.099l.871.87c-3.559-.252-5.54-.216-9.06 0l.87-.87A3.75 3.75 0 0 1 10.493 3z"
    />
  </Svg>
);
export default SvgWatch;
