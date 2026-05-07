import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgBackspace = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16.015 5c2.821 0 4.232 0 5.108.879C22 6.758 22 8.172 22 11v2c0 2.828 0 4.242-.877 5.121-.767.769-1.943.865-4.115.877l-.993.002H9.79l-.898-.004c-.658-.01-1.11-.048-1.5-.18l-.23-.09c-.446-.206-.806-.547-1.33-1.14l-.587-.682-.855-1c-1.494-1.746-2.287-2.674-2.38-3.698L2 12c0-.97.61-1.806 1.83-3.247l.56-.657.855-1c.881-1.031 1.322-1.547 1.917-1.822.447-.205.94-.257 1.73-.27L9.79 5zm1.526 3.47a.747.747 0 0 0-1.058 0l-2.463 2.47-2.464-2.47a.747.747 0 0 0-1.058 0 .75.75 0 0 0 0 1.06L12.962 12l-2.464 2.47a.75.75 0 0 0 0 1.06.747.747 0 0 0 1.058 0l2.464-2.47 2.463 2.47a.747.747 0 0 0 1.058 0 .75.75 0 0 0 0-1.06L15.077 12l2.464-2.47a.75.75 0 0 0 0-1.06"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgBackspace;
