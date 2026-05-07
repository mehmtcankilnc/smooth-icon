import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgFilter1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M18.575 3c.395 0 .592 0 .758.019a3 3 0 0 1 2.649 2.648c.018.166.018.363.018.758 0 .19 0 .286-.006.378a3 3 0 0 1-.906 1.971l-.284.251-4.488 3.847c-.607.52-.91.78-1.088 1.122l-.084.183-.048.136c-.096.327-.096.72-.096 1.42V16.9l-.006.682a3 3 0 0 1-.04.444 3 3 0 0 1-1.332 1.997l-.179.105c-.194.102-.444.206-.843.372-.737.307-1.105.46-1.4.49l-.177.01a2 2 0 0 1-1.937-1.419C9 19.297 9 18.897 9 18.1v-2.26c0-.793 0-1.238-.123-1.604l-.06-.152c-.137-.298-.365-.538-.76-.889l-.453-.392-4.408-3.778a7 7 0 0 1-.284-.25 3 3 0 0 1-.877-1.694l-.03-.278A6 6 0 0 1 2 6.425c0-.198 0-.346.002-.465l.017-.293a3 3 0 0 1 2.39-2.608l.258-.04C4.833 3 5.03 3 5.425 3zM6.75 6a.75.75 0 0 0 0 1.5h10.5a.75.75 0 0 0 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgFilter1;
