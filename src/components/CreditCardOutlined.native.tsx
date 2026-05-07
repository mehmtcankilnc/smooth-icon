import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCreditCardOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M9.25 14.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.5 5c1.398 0 2.097 0 2.648.229a3 3 0 0 1 1.624 1.623C21 7.402 21 8.102 21 9.5V13l-.002.996c-.012 2.178-.108 3.356-.877 4.125s-1.947.865-4.125.877L15 19H9l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155C3 17.242 3 15.828 3 13V9.5c0-1.223 0-1.911.153-2.434l.076-.214a3 3 0 0 1 1.355-1.497l.268-.126C5.402 5 6.102 5 7.5 5zm-12 8c0 1.457.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h6c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091v-2.75h-15zm3-6.5c-.72 0-1.184.001-1.54.025-.341.024-.472.063-.534.09a1.5 1.5 0 0 0-.812.81c-.026.063-.065.194-.089.536-.014.213-.02.466-.022.789h14.994a14 14 0 0 0-.022-.79c-.024-.341-.063-.472-.09-.534a1.5 1.5 0 0 0-.81-.812c-.063-.026-.194-.065-.536-.089-.355-.024-.82-.025-1.539-.025z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCreditCardOutlined;
