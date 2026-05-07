import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCup = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12.439 3.002c2.407.014 3.703.123 4.485.997.818.914.742 2.292.459 4.898l.178.042c2.544.6 2.896 4.08.522 5.175l-1.23.567a1 1 0 0 1-.117.04l-.144 1.31c-.242 2.18-.363 3.271-1.021 3.992l-.105.109a3 3 0 0 1-.345.293l-.152.101C14.19 21 13.097 21 11.04 21c-2.194 0-3.291 0-4.08-.575a3 3 0 0 1-.346-.293l-.104-.109c-.494-.54-.685-1.29-.853-2.55l-.169-1.443-.708-6.368C4.435 6.553 4.262 4.998 5.156 4 6.051 3 7.616 3 10.743 3h.594zm4.49 9.991.525-.241c1.079-.498.92-2.079-.237-2.352z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCup;
