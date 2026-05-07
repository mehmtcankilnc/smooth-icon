import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCopy2 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M10 8c2.828 0 4.242 0 5.121.879l.155.17C16 9.94 16 11.352 16 14v.494l-.002 1.5c-.012 2.178-.108 3.358-.877 4.127l-.17.155c-.772.628-1.933.71-3.955.722L10 21H9l-.996-.002c-2.178-.012-3.356-.108-4.125-.877C3 19.242 3 17.828 3 15v-1c0-2.828 0-4.242.879-5.121.769-.769 1.948-.866 4.126-.878z"
    />
    <Path
      fill={props.color}
      d="M14.553 3c1.249 0 2.256 0 3.054.099.828.102 1.533.32 2.116.832q.185.162.346.346c.512.583.73 1.288.832 2.116C21 7.19 21 8.198 21 9.447v.576c0 1.027 0 1.854-.067 2.517-.07.68-.216 1.271-.565 1.793-.273.41-.625.762-1.035 1.035-.522.349-1.112.495-1.793.565l.067-5.025c0-3.44-1.107-4.408-4.515-4.448H8.067c.07-.68.216-1.271.565-1.793.273-.41.626-.762 1.035-1.035.522-.349 1.113-.495 1.793-.565C12.123 3 12.95 3 13.977 3z"
    />
  </Svg>
);
export default SvgCopy2;
