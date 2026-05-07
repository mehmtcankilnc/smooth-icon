import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgNavigate = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      stroke={props.color}
      strokeWidth={1.5}
      d="M18.074 4.852c.797-.194.99-.064 1.064.01.074.075.204.267.01 1.064-.188.773-.608 1.83-1.212 3.342l-2.4 5.997c-.559 1.397-.959 2.396-1.306 3.079-.173.34-.315.564-.434.708-.114.137-.173.157-.173.157a.86.86 0 0 1-.667-.061c-.007-.005-.06-.04-.14-.186-.091-.163-.19-.41-.297-.776-.218-.734-.43-1.789-.725-3.265-.126-.63-.218-1.165-.512-1.593a2.4 2.4 0 0 0-.61-.61c-.428-.294-.964-.386-1.593-.512-1.476-.295-2.531-.507-3.266-.725-.365-.108-.612-.206-.775-.296-.145-.082-.181-.134-.185-.141a.86.86 0 0 1-.062-.667s.02-.059.157-.173c.144-.119.369-.26.708-.433.683-.348 1.682-.748 3.08-1.307l5.996-2.4c1.512-.604 2.569-1.024 3.342-1.212Z"
    />
  </Svg>
);
export default SvgNavigate;
