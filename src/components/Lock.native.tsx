import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgLock = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M20.5 15.5c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877l-.996.002h-5l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155c-.769-.769-.865-1.947-.877-4.125L3.5 15.5v-1c0-2.652 0-4.06.724-4.95l.155-.171c.606-.607 1.468-.794 2.873-.853L7.25 8.5v-2c0-.882-.006-1.47.128-1.97a3.75 3.75 0 0 1 2.651-2.652c.501-.134 1.09-.128 1.971-.128.882 0 1.47-.006 1.97.128a3.75 3.75 0 0 1 2.652 2.651c.134.501.128 1.09.128 1.971v2l-.001.026c1.405.059 2.266.247 2.872.853.879.879.879 2.293.879 5.121zm-5.25-7v-2c0-.978-.007-1.32-.077-1.582a2.25 2.25 0 0 0-1.591-1.59c-.262-.071-.604-.078-1.582-.078s-1.32.007-1.582.077a2.25 2.25 0 0 0-1.59 1.59c-.071.263-.078.605-.078 1.583v2h6.501zM13.5 13a1.5 1.5 0 1 0-2.238 1.304l.542 2.716c.043.214.35.214.392 0l.543-2.716c.454-.258.761-.745.761-1.304"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgLock;
