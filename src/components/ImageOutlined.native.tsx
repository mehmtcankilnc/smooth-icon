import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgImageOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M19.5 8.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m-1.5 0a1 1 0 1 0-2 0 1 1 0 0 0 2 0"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M21.5 14c0 2.828 0 4.242-.879 5.121S18.328 20 15.5 20h-7l-.996-.002c-2.022-.011-3.183-.094-3.954-.722l-.171-.155C2.5 18.242 2.5 16.828 2.5 14v-4c0-2.652 0-4.06.724-4.95l.155-.171c.769-.769 1.947-.865 4.125-.877L8.5 4h7c2.828 0 4.242 0 5.121.879S21.5 7.172 21.5 10zM20 10c0-1.457-.003-2.398-.097-3.092-.087-.65-.228-.854-.342-.969s-.319-.255-.97-.342c-.693-.094-1.635-.097-3.091-.097h-7c-1.457 0-2.398.003-3.092.097-.65.087-.854.228-.969.342s-.255.319-.342.97C4.003 7.601 4 8.542 4 10v4l.002.802L5.94 13.59a2.75 2.75 0 0 1 3.107.133l2.41 1.806 2.13-2.773a2.75 2.75 0 0 1 4.021-.368L20 14.539 20 14zM8.147 14.922a1.25 1.25 0 0 0-1.413-.059l-2.69 1.68q.019.3.053.549c.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h.675l1.368-1.78zm8.458-1.418v-.001a1.25 1.25 0 0 0-1.827.168L11.065 18.5H15.5c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97q.036-.259.055-.57z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgImageOutlined;
