import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBus = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.5 4c.464 0 .697 0 .892.025a3 3 0 0 1 2.582 2.583c.026.195.026.428.026.892V14q0 .51-.002.962L20 15v4.75c0 .69-.56 1.25-1.25 1.25H18a1.25 1.25 0 0 1-1.235-1.058c-.733.056-1.637.058-2.765.058h-4c-1.13 0-2.033 0-2.768-.057A1.25 1.25 0 0 1 6 21h-.75C4.56 21 4 20.44 4 19.75V7.5c0-.464 0-.697.025-.892a3 3 0 0 1 2.583-2.583C6.803 4 7.036 4 7.5 4zM7.25 15a.75.75 0 0 0-.75.75v.5c0 .414.336.75.75.75H8.5l.102-.005A1 1 0 0 0 8.5 15zm8.25 0a1 1 0 0 0-.103 1.995L15.5 17h1.25a.75.75 0 0 0 .75-.75v-.5a.75.75 0 0 0-.75-.75zm-10-2.25h5.75v-4.5H5.5zm7.25 0h5.75v-4.5h-5.75z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBus;
