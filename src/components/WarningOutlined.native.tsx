import * as React from "react";
import Svg, { G, Path, Circle, Defs, ClipPath } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgWarningOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <G stroke={props.color} clipPath="url(#a)">
      <Path
        strokeWidth={1.5}
        d="M12 3.75c.519 0 1.047.276 1.794 1.217.75.946 1.586 2.386 2.753 4.408l1.731 3c1.168 2.022 1.999 3.465 2.443 4.588.44 1.117.415 1.713.156 2.162-.26.45-.763.769-1.95.945-1.195.178-2.86.18-5.195.18h-3.464c-2.335 0-4-.002-5.195-.18-1.187-.176-1.69-.496-1.95-.945-.26-.45-.285-1.045.156-2.162.444-1.123 1.275-2.566 2.443-4.588l1.731-3c1.167-2.022 2.002-3.462 2.753-4.408.747-.94 1.275-1.217 1.794-1.217Z"
      />
      <Path strokeLinecap="round" strokeWidth={1.5} d="M12 7.75v6.5" />
      <Circle cx={12} cy={17.25} r={0.625} strokeWidth={1.25} />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill="#fff" d="M24 0v24H0V0z" />
      </ClipPath>
    </Defs>
  </Svg>
);
export default SvgWarningOutlined;
