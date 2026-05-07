import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBarcodeOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M17 5.25a.75.75 0 0 0 0 1.5A2.25 2.25 0 0 1 19.25 9v6A2.25 2.25 0 0 1 17 17.25a.75.75 0 0 0 0 1.5A3.75 3.75 0 0 0 20.75 15V9A3.75 3.75 0 0 0 17 5.25M7 5.25A3.75 3.75 0 0 0 3.25 9v6A3.75 3.75 0 0 0 7 18.75a.75.75 0 0 0 0-1.5A2.25 2.25 0 0 1 4.75 15V9A2.25 2.25 0 0 1 7 6.75a.75.75 0 0 0 0-1.5M14.25 7.25a.75.75 0 0 0-.75.75v8a.75.75 0 0 0 1.5 0V8a.75.75 0 0 0-.75-.75M9.75 7.25A.75.75 0 0 0 9 8v8a.75.75 0 0 0 1.5 0V8a.75.75 0 0 0-.75-.75"
    />
    <Path
      fill={props.color}
      d="M16.75 8a.75.75 0 0 0-.75.75v6.5a.75.75 0 0 0 1.5 0v-6.5a.75.75 0 0 0-.75-.75M7.25 8a.75.75 0 0 0-.75.75v6.5a.75.75 0 0 0 1.5 0v-6.5A.75.75 0 0 0 7.25 8M12 8.75a.75.75 0 0 0-.75.75v5a.75.75 0 0 0 1.5 0v-5a.75.75 0 0 0-.75-.75"
    />
  </Svg>
);
export default SvgBarcodeOutlined;
