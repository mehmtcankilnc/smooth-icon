import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgNavigateCircle = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="m14.752 9.91-1.5 3.747q-.13.325-.241.595l-.13-.629c-.052-.264-.126-.75-.366-1.19l-.114-.186-.138-.184a2.5 2.5 0 0 0-.325-.326l-.185-.138-.186-.114c-.44-.24-.926-.314-1.19-.367q-.344-.07-.63-.13.271-.11.596-.24l3.748-1.5c.435-.174.791-.315 1.087-.427-.112.296-.252.653-.426 1.088"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m4.793 5.207c-.468-.468-1.397-.097-3.255.647l-.004.001-3.749 1.5c-1.729.691-2.593 1.037-2.737 1.488-.083.26-.057.541.072.781l.05.075c.291.365 1.2.547 2.912.89l.29.059c.251.054.405.1.532.187q.155.107.261.26c.115.169.158.385.244.814l.002.009.246 1.201c.225 1.038.406 1.593.719 1.76l.092.045c.187.077.393.096.592.055l.097-.027c.338-.108.617-.621 1.028-1.6l.46-1.137 1.5-3.75.002-.003c.743-1.858 1.114-2.787.646-3.255"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgNavigateCircle;
