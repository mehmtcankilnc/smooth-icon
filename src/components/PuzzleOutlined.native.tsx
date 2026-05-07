import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgPuzzleOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      stroke={props.color}
      strokeWidth={1.5}
      d="M10.1 3.25c1.16 0 2.1.94 2.1 2.1v.528c0 .647.525 1.172 1.172 1.172h1.953c.898 0 1.625.728 1.625 1.625v1.953c0 .647.525 1.172 1.172 1.172h.528a2.1 2.1 0 0 1 0 4.2h-.528c-.647 0-1.172.525-1.172 1.172v1.953c0 .897-.727 1.625-1.625 1.625H13.01a.78.78 0 0 1-.756-.968l.014-.056a2.234 2.234 0 1 0-4.333 0l.013.056a.78.78 0 0 1-.756.968h-1.88a2.1 2.1 0 0 1-2.061-2.061v-1.88a.78.78 0 0 1 .968-.756l.056.013a2.233 2.233 0 1 0 0-4.333l-.056.014a.78.78 0 0 1-.968-.756V8.675c0-.898.728-1.625 1.625-1.625h1.953C7.475 7.05 8 6.525 8 5.878V5.35c0-1.16.94-2.1 2.1-2.1Z"
    />
  </Svg>
);
export default SvgPuzzleOutlined;
