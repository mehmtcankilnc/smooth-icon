import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBuildOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M12.362 4.213a4.49 4.49 0 0 1 5.982-.326l-3.117 3.118c-.005.005-.031.031-.055.058a1 1 0 0 0-.054.066l-.062.099a1 1 0 0 0-.04.085l-.03.088a1 1 0 0 0-.03.2v.08c.004.136.008.3.03.444.023.146.08.394.288.601s.454.264.6.287c.144.023.309.027.446.03.007 0 .043.002.079 0a.85.85 0 0 0 .538-.214l.057-.055 3.134-3.136a4.153 4.153 0 0 1-.105 5.764l-.932.932a2.61 2.61 0 0 1-3.376.266.95.95 0 0 0-1.231.098l-6.55 6.55a2.25 2.25 0 1 1-3.182-3.182l6.55-6.55a.95.95 0 0 0 .098-1.231 2.61 2.61 0 0 1 .267-3.376z"
    />
  </Svg>
);
export default SvgBuildOutlined;
