import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPlayOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M5.142 3.34c.454-.257 1.057-.274 2.185.194 1.134.47 2.588 1.34 4.624 2.561l5.197 3.118c1.297.78 2.196 1.32 2.78 1.801.578.475.684.758.684.986s-.106.511-.683.986c-.585.48-1.484 1.022-2.781 1.8l-5.197 3.119c-2.036 1.221-3.49 2.091-4.624 2.561-1.128.468-1.73.45-2.185.194-.455-.258-.781-.765-.96-1.974C4.002 17.472 4 15.777 4 13.403v-2.806l.003-1.656c.009-1.535.044-2.716.179-3.627.179-1.209.505-1.716.96-1.974Z"
    />
  </Svg>
);
export default SvgPlayOutlined;
