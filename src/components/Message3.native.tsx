import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMessage3 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M7.595 18.247C5 8 17.905 5.5 20.628 13.155a7 7 0 0 1 .28 3.658l.588 2.458a1.75 1.75 0 0 1-1.52 2.149l-2.666.276-.024.001a7 7 0 0 1-8.15-1.193l-.22-.227a7 7 0 0 1-1.321-2.03M11 14.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2m3 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M12.36 1.506a9 9 0 0 1 3.934 1.067l.24.134A9 9 0 0 1 21.01 9.85q.031.444.02.886c-.009.284-.376.372-.545.144-5.155-6.955-16.52-2.24-14.113 6.812.056.21-.112.42-.327.397l-1.987-.221a1.75 1.75 0 0 1-1.515-2.12l.72-3.238-.035-.149A9 9 0 0 1 3.126 9.2l.045-.272A9 9 0 0 1 4.772 5.18l.167-.22a9 9 0 0 1 7.146-3.46z"
    />
  </Svg>
);
export default SvgMessage3;
