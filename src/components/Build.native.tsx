import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBuild = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M11.831 3.683a5.24 5.24 0 0 1 7.409 0 .26.26 0 0 1 0 .37l-3.483 3.483c-.021.022-.033.032-.04.045l-.008.02a.2.2 0 0 0-.003.061c.014.594.038.617.631.631.03.001.047.001.06-.003l.021-.007a.2.2 0 0 0 .046-.04l3.447-3.448a.31.31 0 0 1 .44 0l.203.202a4.904 4.904 0 0 1 0 6.935l-.932.932a3.36 3.36 0 0 1-4.347.343.2.2 0 0 0-.261.02l-6.55 6.55a3 3 0 1 1-4.242-4.241l6.55-6.55c.07-.07.078-.18.02-.261a3.36 3.36 0 0 1 .345-4.347z"
    />
  </Svg>
);
export default SvgBuild;
