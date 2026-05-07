import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCompass = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="m13.047 12.768-.081.198q-.08.033-.198.08l-3.025 1.21 1.21-3.024.08-.199.2-.08 3.024-1.21z"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2m4.405 5.595c-.233-.233-.696-.048-1.622.322l-4.108 1.644-.26.105c-.228.095-.366.166-.475.274-.143.144-.221.338-.375.722l-.004.013-1.644 4.108-.24.612c-.18.487-.247.784-.122.964l.04.046c.175.175.478.115 1.01-.083l.612-.239 4.108-1.643.014-.005c.334-.134.525-.21.663-.324l.058-.051c.143-.144.221-.338.375-.722l.005-.013 1.643-4.108c.37-.926.555-1.39.322-1.622"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCompass;
