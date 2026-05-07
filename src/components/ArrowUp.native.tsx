import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgArrowUp = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M6.514 7.179a.75.75 0 0 0 .972 1.142L7 7.75zM9.41 5.702l.486.571zm5.182 0 .485-.571-.005-.005zm1.923 2.62a.75.75 0 1 0 .972-1.143L17 7.75zm-1.923-2.62-.486.571.005.005zM11.25 20a.75.75 0 0 0 1.5 0h-1.5m1.5-15a.75.75 0 0 0-1.5 0h1.5M7 7.75l.486.571 2.41-2.048-.487-.571-.485-.571-2.41 2.048zm7.59-2.048-.485.571 2.41 2.048L17 7.75l.486-.571-2.41-2.048zm-5.18 0 .485.571c.633-.538 1.056-.895 1.409-1.127.335-.22.53-.271.696-.271v-1.5c-.569 0-1.051.21-1.518.517-.45.294-.955.725-1.558 1.239zm5.18 0 .48-.576zl-.48.576zm0 0 .486-.571c-.603-.514-1.108-.945-1.558-1.24-.467-.305-.95-.516-1.518-.516v1.5c.166 0 .36.052.696.271.353.232.776.59 1.409 1.127zM12 20h.75V5h-1.5v15z"
    />
  </Svg>
);
export default SvgArrowUp;
