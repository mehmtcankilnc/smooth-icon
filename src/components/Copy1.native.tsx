import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCopy1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14 8c-2.828 0-4.242 0-5.121.879l-.155.17C8 9.94 8 11.352 8 14v.494l.002 1.5c.012 2.178.108 3.358.877 4.127l.17.155c.772.628 1.933.71 3.955.722L14 21h1l.996-.002c2.178-.012 3.356-.108 4.125-.877C21 19.242 21 17.828 21 15v-1c0-2.828 0-4.242-.879-5.121-.769-.769-1.948-.866-4.126-.878z"
    />
    <Path
      fill={props.color}
      d="M9.447 3c-1.249 0-2.256 0-3.054.099-.828.102-1.533.32-2.116.832a4 4 0 0 0-.346.346c-.512.583-.73 1.288-.832 2.116C3 7.19 3 8.198 3 9.447v.576c0 1.027 0 1.854.067 2.517.07.68.216 1.271.565 1.793.273.41.626.762 1.035 1.035.522.349 1.113.495 1.793.565l-.067-5.025c0-3.44 1.107-4.408 4.515-4.448h5.025c-.07-.68-.216-1.271-.565-1.793a3.8 3.8 0 0 0-1.035-1.035c-.522-.349-1.113-.495-1.793-.565C11.877 3 11.05 3 10.023 3z"
    />
  </Svg>
);
export default SvgCopy1;
