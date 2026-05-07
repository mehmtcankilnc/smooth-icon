import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgMail1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M21.634 7.358c.116.865.116 1.965.116 3.327v3.13c0 1.363 0 2.462-.116 3.327-.121.9-.38 1.657-.983 2.26-.602.601-1.36.86-2.26.982-.864.116-1.963.116-3.326.116H10a.75.75 0 0 1 0-1.5 1.312 1.312 0 1 0 0-2.625H8.582c-.212 0-.363-.417-.275-.61A1.25 1.25 0 0 0 7.167 14H3a.75.75 0 0 1-.75-.75v-2.565c0-1.363 0-2.462.116-3.327A7 7 0 0 1 2.424 7l1.383 1.015 5.818 4.761a3.74 3.74 0 0 0 1.746.795 3.75 3.75 0 0 0 3.004-.795l5.817-4.761L21.576 7a7 7 0 0 1 .058.358"
    />
    <Path
      fill={props.color}
      d="M7.25 17.25a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5zM5.25 14.75a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1 0-1.5zM15.065 4c1.362 0 2.462 0 3.327.116.9.121 1.657.38 2.26.983q.189.19.336.401l-1.198.908-.015.012-6.35 5.195a2.25 2.25 0 0 1-2.85 0L4.225 6.42l-.016-.012L3 5.517a3 3 0 0 1 .349-.418c.602-.602 1.36-.862 2.26-.983C6.472 4 7.571 4 8.935 4z"
    />
  </Svg>
);
export default SvgMail1;
