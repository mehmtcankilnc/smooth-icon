import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMail2 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="m19.24 18.894 1.019 1.194c-.88.412-2.195.412-4.359.412H8.097c-2.071 0-3.364 0-4.243-.362l-.17-.078 1.075-1.166 5.444-6.196a3.67 3.67 0 0 0 3.593 0zM21.661 6.771c.09.773.089 1.76.089 3.052v4.854c0 2.008 0 3.281-.335 4.154l-.072.169-1.162-1.248-5.2-5.917 5.28-4.089zM3.737 7.746l5.282 4.089-5.2 5.917-1.173 1.223c-.395-.876-.396-2.178-.396-4.298V9.82c0-1.3 0-2.292.09-3.067zM15.9 4c2.758 0 4.137 0 4.994.854q.188.187.325.413l-1.211.83-6.66 5.159a2.2 2.2 0 0 1-2.696 0l-7.826-6.06q.06-.092.13-.177l.151-.165C3.964 4 5.342 4 8.1 4z"
    />
  </Svg>
);
export default SvgMail2;
