import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgUnlock = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M20.5 15.5c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877l-.996.002h-5l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155c-.769-.769-.865-1.947-.877-4.125L3.5 15.5v-1c0-2.652 0-4.06.724-4.95l.155-.171c.606-.607 1.468-.794 2.873-.853L7.25 8.5v-2c0-.882-.006-1.47.128-1.97a3.75 3.75 0 0 1 2.651-2.652c.501-.134 1.09-.128 1.971-.128h.5c.44 0 .733-.001.99.032a3.75 3.75 0 0 1 3.228 3.229c.033.256.032.549.032.989a.75.75 0 0 1-1.5 0c0-.488-.002-.66-.02-.794a2.25 2.25 0 0 0-1.936-1.937c-.134-.017-.306-.02-.794-.02H12c-.978.001-1.32.008-1.582.078a2.25 2.25 0 0 0-1.59 1.59c-.071.263-.078.605-.078 1.583v2h5.75c2.828 0 4.242 0 5.121.879s.879 2.293.879 5.121zm-7-2.5a1.5 1.5 0 1 0-2.238 1.304l.542 2.716c.043.214.35.214.392 0l.543-2.716c.454-.258.761-.745.761-1.304"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgUnlock;
