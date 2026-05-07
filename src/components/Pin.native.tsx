import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPin = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M11.087 3.105a5 5 0 0 1 7.055 5.297c1.339.554 2.103 1.043 2.457 1.838q.039.09.073.18c.441 1.194-.204 2.534-1.493 5.212l-.48.98c-.435.851-.763 1.325-1.269 1.548l-.106.043-.131.043c-.485.132-1.03.016-1.86-.264l-1.028-.366-3.478-1.266-1.795 4.932a.75.75 0 0 1-1.41-.512l1.795-4.934-3.477-1.265-1.024-.381c-.89-.348-1.395-.627-1.668-1.109l-.053-.101c-.244-.497-.19-1.071.023-2.002l.262-1.06c.688-2.7 1.054-4.136 2.008-4.825l.199-.128.172-.09c.781-.382 1.68-.265 3.062.171a5 5 0 0 1 2.166-1.941m3.31 1.242a3.5 3.5 0 0 0-2.676.117l-.225.114a3.5 3.5 0 0 0-1.106.972l.804.291 4.697 1.71.802.293a3.5 3.5 0 0 0-.223-1.455l-.098-.232a3.5 3.5 0 0 0-1.975-1.81"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgPin;
