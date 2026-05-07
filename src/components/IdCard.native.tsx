import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgIdCard = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M13 3c2.828 0 4.242 0 5.121.879S19 6.172 19 9v6c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L13 21h-2l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155c-.769-.769-.865-1.947-.877-4.125L5 15V9c0-2.652 0-4.06.724-4.95l.155-.171C6.758 3 8.172 3 11 3zm.5 13.5a1 1 0 1 0 0 2h2a1 1 0 0 0 .102-1.995L15.5 16.5zm1-2.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2m-3.75-8.5a.75.75 0 0 0 0 1.5h2.5a.75.75 0 0 0 0-1.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgIdCard;
