import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgDislike = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.58 4.5c1.007 0 1.7 0 2.305.212.805.283 1.49.832 1.94 1.557.34.545.49 1.224.71 2.21l.029.132.436 1.966A3.635 3.635 0 0 1 16.452 15h-.363a1.826 1.826 0 0 0-1.8 2.127l.229 1.38a2.14 2.14 0 0 1-4.025 1.31l-1.638-3.273c-.1-.2-.15-.3-.156-.4s.037-.226.123-.474c.188-.54.24-1.065.226-1.976V6c0-.783-.001-1.174.107-1.31a.4.4 0 0 1 .081-.082c.137-.108.436-.108 1.033-.108zm-8.08 0a1 1 0 0 1 1 1v9a1 1 0 1 1-2 0v-9a1 1 0 0 1 1-1"
    />
  </Svg>
);
export default SvgDislike;
