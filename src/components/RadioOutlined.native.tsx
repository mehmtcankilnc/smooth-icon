import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgRadioOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M16 13a3 3 0 1 1 0 6 3 3 0 0 1 0-6m0 1.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="M10.25 16.75a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5zM6 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2M10 13a1 1 0 1 1 0 2 1 1 0 0 1 0-2"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M18 2a.75.75 0 0 1 .75.75v3.271c.789.036 1.316.13 1.75.381A3 3 0 0 1 21.598 7.5C22 8.196 22 9.13 22 11v5c0 2.828 0 4.242-.879 5.121-.769.769-1.947.865-4.125.877L16 22H8c-2.652 0-4.06 0-4.95-.724l-.171-.155c-.769-.769-.865-1.947-.877-4.125L2 16v-5c0-1.752 0-2.683.331-3.366l.071-.134a3 3 0 0 1 .931-.994l.167-.104c.522-.301 1.178-.377 2.263-.396L7 6h10l.25.001V2.75A.75.75 0 0 1 18 2M3.5 16c0 1.456.003 2.398.097 3.092.087.65.228.854.342.969s.319.255.97.342c.693.094 1.634.097 3.091.097h8c1.456 0 2.398-.003 3.092-.097.65-.087.854-.228.969-.342s.255-.319.342-.97c.094-.693.097-1.635.097-3.091v-4.25h-17zM7 7.5c-.962 0-1.584.001-2.055.044-.45.04-.613.11-.695.157a1.5 1.5 0 0 0-.549.549c-.047.082-.116.245-.157.695-.03.336-.037.748-.04 1.305h16.992c-.003-.557-.01-.97-.04-1.305-.04-.45-.11-.613-.157-.695a1.5 1.5 0 0 0-.549-.549c-.082-.047-.245-.116-.695-.157C18.584 7.5 17.962 7.5 17 7.5z"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgRadioOutlined;
