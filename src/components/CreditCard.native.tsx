import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCreditCard = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M20.5 10.25a.5.5 0 0 1 .5.5V13l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L15 19H9l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155C3 17.242 3 15.828 3 13v-2.25a.5.5 0 0 1 .5-.5zM6.75 14.5a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5z"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M16.5 5c1.398 0 2.097 0 2.648.229a3 3 0 0 1 1.624 1.623c.146.354.199.77.217 1.394a.49.49 0 0 1-.495.504H3.506a.49.49 0 0 1-.495-.504c.015-.503.052-.87.142-1.18l.076-.214a3 3 0 0 1 1.355-1.497l.268-.126C5.402 5 6.102 5 7.5 5z"
    />
  </Svg>
);
export default SvgCreditCard;
