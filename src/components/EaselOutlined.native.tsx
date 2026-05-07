import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgEaselOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeLinecap="round"
      strokeWidth={1.5}
      d="M9 15.162 7 21m2-5.838h3m-3 0c-1.87 0-2.804 0-3.5-.402a3 3 0 0 1-1.098-1.098C4 12.966 4 12.032 4 10.162v-.351c0-2.204 0-3.305.55-4.084a3 3 0 0 1 .718-.717c.778-.55 1.88-.55 4.083-.55H12m3 10.702L17 21m-2-5.838h-3m3 0c1.87 0 2.804 0 3.5-.402a3 3 0 0 0 1.098-1.098c.402-.696.402-1.63.402-3.5v-.351c0-2.204 0-3.305-.55-4.084a3 3 0 0 0-.718-.717c-.778-.55-1.88-.55-4.083-.55H12m0 10.702v2.92m0-13.623V3"
    />
  </Svg>
);
export default SvgEaselOutlined;
