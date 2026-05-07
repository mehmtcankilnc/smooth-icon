import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMusic = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M17.037 2.758a3 3 0 0 1 3.12 2.248c.093.366.093.86.093 1.847 0 .162-.003.3-.004.422q.003.03.004.063v8.5a1 1 0 0 1-.006.082q.005.084.006.168a3 3 0 1 1-3-3c.547 0 1.058.149 1.5.404v-3.47q-.047.028-.096.054c-.22.117-.48.204-.999.377l-4.41 1.47-.621.205c-.544.177-.878.27-1.161.29a3 3 0 0 1-1.713-.397v5.817a1 1 0 0 1-.006.082q.005.083.006.168a3 3 0 1 1-3-3c.547 0 1.058.149 1.5.404V9.338q0-.046.006-.09l-.004-.271-.002-.654c0-.41 0-.667.018-.874l.023-.193a3 3 0 0 1 1.402-2.07l.153-.086c.22-.117.48-.204.999-.377l4.41-1.47c.82-.273 1.28-.427 1.636-.48z"
    />
  </Svg>
);
export default SvgMusic;
