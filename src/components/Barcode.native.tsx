import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBarcode = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M7 5.25A3.75 3.75 0 0 0 3.25 9v6A3.75 3.75 0 0 0 7 18.75h10A3.75 3.75 0 0 0 20.75 15V9A3.75 3.75 0 0 0 17 5.25zm7.25 2A.75.75 0 0 1 15 8v8a.75.75 0 0 1-1.5 0V8a.75.75 0 0 1 .75-.75m-4.5 0a.75.75 0 0 1 .75.75v8A.75.75 0 0 1 9 16V8a.75.75 0 0 1 .75-.75m7 .75a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5a.75.75 0 0 1 .75-.75m-9.5 0a.75.75 0 0 1 .75.75v6.5a.75.75 0 0 1-1.5 0v-6.5A.75.75 0 0 1 7.25 8m4.75.75a.75.75 0 0 1 .75.75v5a.75.75 0 0 1-1.5 0v-5a.75.75 0 0 1 .75-.75"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBarcode;
