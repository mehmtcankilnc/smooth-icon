import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgInfoCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10m-7.608 5.14a.75.75 0 0 0-.784-1.28q-.23.141-.412.248c-.099.058-.154.06-.17.058s-.041-.008-.076-.036c-.08-.067-.2-.257-.2-.574V11.75a1.64 1.64 0 0 0-.553-1.244 1.42 1.42 0 0 0-1.424-.263 4.6 4.6 0 0 0-1.223.657.75.75 0 0 0 .9 1.2c.273-.204.546-.338.786-.427a.2.2 0 0 1 .014.077v3.806c0 .66.246 1.317.743 1.73.543.45 1.283.514 1.963.115q.2-.116.436-.261M13.25 7.75a1.25 1.25 0 1 0-2.5 0 1.25 1.25 0 0 0 2.5 0"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgInfoCircle;
