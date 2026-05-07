import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowLeft = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.822 6.514a.75.75 0 0 0-1.143.972L16.25 7zm1.476 2.895-.571.486zm0 5.182.571.485zm-2.62 1.923a.75.75 0 0 0 1.143.972L16.25 17zM4 11.25a.75.75 0 0 0 0 1.5v-1.5m15 1.5a.75.75 0 0 0 0-1.5v1.5M16.25 7l-.572.486 2.049 2.41.571-.487.571-.485-2.047-2.41zm2.048 7.59-.571-.485-2.049 2.41.572.485.572.486 2.047-2.41zm0-5.18-.571.485c.538.633.895 1.056 1.127 1.409.22.335.271.53.271.696h1.5c0-.569-.21-1.051-.517-1.518-.294-.45-.725-.955-1.239-1.558zm0 5.18.572.486c.513-.603.944-1.108 1.238-1.558.306-.467.517-.95.517-1.518h-1.5c0 .166-.052.36-.271.696-.232.353-.59.776-1.127 1.409zM4 12v.75h15v-1.5H4z"
    />
  </Svg>
);
export default SvgArrowLeft;
