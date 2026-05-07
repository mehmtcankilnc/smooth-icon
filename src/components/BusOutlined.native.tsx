import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBusOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M8.5 15a1 1 0 0 1 .103 1.995L8.5 17H7.25a.75.75 0 0 1-.75-.75v-.5a.75.75 0 0 1 .75-.75zM16.75 15a.75.75 0 0 1 .75.75v.5a.75.75 0 0 1-.75.75H15.5l-.102-.005A1 1 0 0 1 15.5 15z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.5 4c.464 0 .697 0 .892.025a3 3 0 0 1 2.583 2.583c.025.195.025.428.025.892V14q0 .51-.002.962L20 15v4.75c0 .69-.56 1.25-1.25 1.25H18a1.25 1.25 0 0 1-1.234-1.058c-.734.056-1.637.058-2.766.058h-4c-1.13 0-2.033 0-2.767-.057A1.25 1.25 0 0 1 6 21h-.75C4.56 21 4 20.44 4 19.75V15l.001-.038V7.5c0-.464-.001-.697.024-.892A3 3 0 0 1 6.61 4.025C6.803 4 7.036 4 7.5 4zm-11 10.25c0 1.316.009 2.189.097 2.842.087.65.228.854.343.969.114.114.318.255.968.342.694.094 1.636.097 3.092.097h4c1.457 0 2.398-.003 3.092-.097.65-.087.855-.228.969-.342s.255-.319.342-.97c.088-.652.097-1.525.097-2.841zm0-1.5h5.75v-4.5H5.5zm7.25 0h5.75v-4.5h-5.75zM7.5 5.5c-.51 0-.622.003-.695.013A1.5 1.5 0 0 0 5.523 6.75h12.955a1.5 1.5 0 0 0-1.283-1.237c-.073-.01-.184-.013-.695-.013z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBusOutlined;
