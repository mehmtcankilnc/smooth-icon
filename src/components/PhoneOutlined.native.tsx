import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPhoneOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M6.707 3.272a2.25 2.25 0 0 1 1.688.498c.166.137.323.328.771.888l1.242 1.553c.334.417.3 1.02-.077 1.397a2.55 2.55 0 0 0-.541 2.807l.025.06a7.06 7.06 0 0 0 3.71 3.71l.06.025a2.55 2.55 0 0 0 2.807-.541 1.05 1.05 0 0 1 1.397-.078l1.553 1.243c.56.448.75.606.888.772a2.25 2.25 0 0 1 .497 1.687c-.024.213-.099.45-.326 1.13l-.557 1.673a1.69 1.69 0 0 1-1.6 1.154C9.687 21.25 2.75 14.313 2.75 5.757c0-.726.465-1.371 1.153-1.601l1.674-.558c.68-.226.916-.301 1.13-.326Z"
    />
  </Svg>
);
export default SvgPhoneOutlined;
