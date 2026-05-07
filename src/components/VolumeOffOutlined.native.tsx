import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgVolumeOffOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M11.923 4.534c1.128-.468 1.73-.45 2.185-.194.455.258.781.765.96 1.974.18 1.214.182 2.909.182 5.283v.806c0 2.374-.002 4.069-.182 5.283-.179 1.209-.505 1.716-.96 1.974-.454.257-1.057.274-2.185-.194-1.134-.47-2.588-1.34-4.624-2.561l-.347-.208c-.174-.105-.291-.176-.415-.238a4 4 0 0 0-.533-.221 7 7 0 0 0-.462-.126c-1.088-.272-1.462-.375-1.741-.55a2.25 2.25 0 0 1-.939-1.202c-.103-.314-.112-.702-.112-1.823v-1.074c0-1.121.01-1.509.112-1.823a2.25 2.25 0 0 1 .939-1.201c.28-.176.653-.28 1.741-.552.197-.049.33-.082.462-.125q.275-.09.533-.22c.124-.063.241-.134.415-.239l.347-.208c2.036-1.221 3.49-2.091 4.624-2.561Z"
    />
  </Svg>
);
export default SvgVolumeOffOutlined;
