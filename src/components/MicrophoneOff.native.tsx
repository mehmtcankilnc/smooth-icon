import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMicrophoneOff = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M20.044 3.22a.75.75 0 0 1 1.06 1.06L3.78 21.605a.75.75 0 0 1-1.06-1.061zM17.75 11a.75.75 0 0 1 .75.75 5.75 5.75 0 0 1-5.75 5.75h-.25v1.75H17a.75.75 0 0 1 0 1.5H6.5l1.5-1.5h3V17.5h-.25c-.388 0-.543-.458-.268-.732l.622-.622a.5.5 0 0 1 .353-.146h1.293A4.25 4.25 0 0 0 17 11.75a.75.75 0 0 1 .75-.75M5.75 11a.75.75 0 0 1 .75.75c0 .788.215 1.526.589 2.158a.545.545 0 0 1-.066.662l-.371.37c-.211.211-.56.193-.722-.057A5.7 5.7 0 0 1 5 11.75a.75.75 0 0 1 .75-.75"
    />
    <Path
      fill={props.color}
      d="M15.192 12.057c.195-.196.527-.047.456.22a3 3 0 0 1-2.121 2.12c-.267.072-.415-.26-.22-.455z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.75 2.5c.93 0 1.395 0 1.777.103a3 3 0 0 1 2.12 2.12c.065.24.088.513.096.913a.5.5 0 0 1-.144.358L12.69 8.902a.35.35 0 0 1-.248.1L12 9h-1a.75.75 0 0 0-.75.75c0 .255.284.48.503.616.117.073.148.24.054.34l-1.392 1.472-.676.675c-.217.217-.58.19-.71-.088a3 3 0 0 1-.119-.297l-.057-.192c-.077-.286-.096-.619-.1-1.16L7.75 10.5v-4c0-.814 0-1.272.068-1.629l.035-.147a3 3 0 0 1 1.93-2.064l.19-.057c.382-.103.847-.103 1.777-.103m-.75 4A.75.75 0 0 0 11 8h1.5a.75.75 0 0 0 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgMicrophoneOff;
