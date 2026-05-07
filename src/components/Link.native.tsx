import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLink = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M7.252 6.005c.41-.051.748.29.748.703 0 .414-.338.744-.746.813-.917.154-1.77.59-2.436 1.256l-.154.16a4.501 4.501 0 0 0 2.59 7.459c.408.069.746.398.746.812l-.004.078c-.036.352-.317.634-.668.63l-.076-.005a6 6 0 0 1-3.314-1.537l-.18-.173A6 6 0 0 1 7.252 6.005m9.496 0a6 6 0 0 1 3.494 10.196l-.18.173a6 6 0 0 1-3.314 1.537l-.076.005c-.35.004-.632-.277-.668-.63L16 17.208c0-.414.338-.743.746-.812a4.5 4.5 0 0 0 2.59-7.458l-.154-.161a4.5 4.5 0 0 0-2.436-1.256c-.408-.07-.746-.399-.746-.813s.337-.754.748-.703m-.498 5.203a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgLink;
