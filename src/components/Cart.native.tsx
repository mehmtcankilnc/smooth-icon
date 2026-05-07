import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgCart = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M10 19.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2M15 19.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M3.622 3.01a.75.75 0 0 1 .867.613l.656 3.812c.826-.596 2.128-.684 4.279-.696l1.158-.002h3.834c3.287 0 4.932 0 5.83 1.06.9 1.062.63 2.684.089 5.927l-.143.843c-.317 1.843-.561 2.837-1.296 3.46l-.162.124c-.834.586-2.043.586-4.318.586h-4.69c-1.735-.01-2.74-.078-3.463-.586l-.162-.125c-.838-.71-1.04-1.909-1.438-4.302-.16-.962-.296-1.781-.385-2.485L3.011 3.877a.75.75 0 0 1 .61-.866m6.738 7.524a.75.75 0 0 0-1.48.246l.74 4.44a.75.75 0 0 0 1.48-.248zm5.148-.66a.75.75 0 0 0-.865.616l-.748 4.438a.75.75 0 0 0 1.48.249l.748-4.438a.75.75 0 0 0-.615-.864"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgCart;
