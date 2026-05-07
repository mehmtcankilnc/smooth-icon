import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPaperPlaneOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M19.972 3.759a.7.7 0 0 1 .221.047.7.7 0 0 1 .048.222c.02.213.006.516-.061.916-.134.8-.447 1.851-.893 3.07-.89 2.432-2.261 5.402-3.595 8.105-.781 1.585-1.331 2.696-1.816 3.404-.507.74-.74.735-.824.724-.082-.01-.31-.068-.612-.929-.288-.82-.536-2.053-.887-3.808l-.412-2.062-.099-.49-.49-.099-2.062-.412c-1.755-.35-2.988-.599-3.808-.887-.86-.303-.918-.53-.93-.612-.01-.085-.014-.317.726-.824.707-.485 1.818-1.035 3.403-1.816 2.703-1.334 5.673-2.705 8.104-3.595 1.22-.446 2.271-.76 3.07-.893.401-.067.704-.082.917-.061Z"
    />
  </Svg>
);
export default SvgPaperPlaneOutlined;
