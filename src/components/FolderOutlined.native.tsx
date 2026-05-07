import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFolderOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M6.56 2.75c.853 0 1.145.006 1.403.073.344.09.662.26.928.496.198.177.365.417.838 1.127l.276.413c.132.195.28.39.475.537q.22.166.478.256c.231.081.475.096.71.098H16c1.435 0 2.436.002 3.191.104.734.098 1.123.278 1.4.555s.457.666.555 1.4c.102.755.104 1.756.104 3.191v5c0 1.435-.002 2.436-.104 3.191-.098.734-.278 1.123-.555 1.4s-.666.457-1.4.555c-.755.102-1.756.104-3.191.104H8c-1.435 0-2.436-.002-3.191-.104-.734-.098-1.123-.278-1.4-.555s-.457-.666-.555-1.4c-.102-.755-.104-1.756-.104-3.191V6.56c0-.738 0-1.252.03-1.654.027-.395.079-.625.155-.8a2.25 2.25 0 0 1 1.171-1.171c.175-.076.405-.128.8-.156.402-.028.916-.029 1.654-.029Z"
    />
  </Svg>
);
export default SvgFolderOutlined;
