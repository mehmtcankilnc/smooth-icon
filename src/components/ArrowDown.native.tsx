import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowDown = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M17.486 16.822a.75.75 0 0 0-.972-1.143l.486.571zm-2.895 1.476.485.571zm-5.182 0-.485.571zm-1.923-2.62a.75.75 0 0 0-.972 1.143L7 16.25zM12.75 4a.75.75 0 0 0-1.5 0h1.5m-1.5 15a.75.75 0 0 0 1.5 0h-1.5M17 16.25l-.486-.572-2.41 2.049.487.571.485.571 2.41-2.047zm-7.59 2.048.485-.571-2.41-2.049L7 16.25l-.486.572 2.41 2.047zm5.18 0-.485-.571c-.633.538-1.056.895-1.409 1.127-.335.22-.53.271-.696.271v1.5c.569 0 1.051-.21 1.518-.517.45-.294.955-.725 1.558-1.239zm-5.18 0-.486.572c.603.513 1.108.944 1.558 1.238.467.306.95.517 1.518.517v-1.5c-.166 0-.36-.052-.696-.271-.353-.232-.776-.59-1.409-1.127zM12 4h-.75v15h1.5V4z"
    />
  </Svg>
);
export default SvgArrowDown;
