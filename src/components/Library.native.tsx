import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLibrary = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M18.23 4.062c.937-.082 1.406-.122 1.723.141.317.264.358.732.44 1.66l1.046 11.843c.082.93.122 1.396-.144 1.71-.2.236-.514.318-1.054.378l-.62.058-.995.088-.621.047c-.498.031-.811.013-1.043-.143l-.06-.047c-.318-.264-.36-.729-.442-1.66l-.969-10.98v1.685H7.606V6.657a1 1 0 0 1 .89-.54h5.996c.48 0 .88.337.976.784l-.053-.606c-.082-.93-.122-1.396.144-1.71s.735-.356 1.673-.437zM5.498 4.136c.942 0 1.413 0 1.706.29a.84.84 0 0 1 .218.403v14.465a.84.84 0 0 1-.218.404c-.22.217-.54.271-1.084.285l-.622.005H4.5l-.623-.005c-.499-.013-.809-.06-1.026-.235l-.057-.05c-.293-.29-.293-.758-.293-1.692V6.117c0-.933 0-1.4.293-1.691.293-.29.764-.29 1.706-.29z"
    />
    <Path
      fill={props.color}
      d="M15.491 18.997c0 .547-.447.99-.999.99H8.496a1 1 0 0 1-.89-.538v-2.186h7.885zM15.491 15.778H7.606v-5.45h7.885z"
    />
  </Svg>
);
export default SvgLibrary;
