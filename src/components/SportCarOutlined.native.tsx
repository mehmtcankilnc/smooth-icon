import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSportCarOutlined = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M14.25 13.636c.414 0 .75.326.75.728a.74.74 0 0 1-.75.727h-4.5a.74.74 0 0 1-.75-.727c0-.402.336-.728.75-.728zM6.5 12.667c.828 0 1.5.702 1.5.97 0 .267-.672.484-1.5.484S5 13.42 5 13.151c0-.267.672-.484 1.5-.484M17.5 12.667c.828 0 1.5.217 1.5.485 0 .267-.672.97-1.5.97s-1.5-.218-1.5-.486c0-.267.672-.97 1.5-.97"
    />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M8 6.364c3-.485 5-.485 8 0 2.18.352 1.804 3.157 4 3.394.538.058 1 .446 1 .97v6.544a.74.74 0 0 1-.751.728h-1.248a.74.74 0 0 1-.751-.728v-.242H5.75v.242a.74.74 0 0 1-.751.728H3.751A.74.74 0 0 1 3 17.272v-6.544c0-.524.462-.912 1-.97 2.196-.237 1.82-3.042 4-3.394m-2.382 5.575c-.4 0-.768.22-.947.568a.7.7 0 0 1-.171.214v2.18c0 .372.312.675.696.675h13.608a.686.686 0 0 0 .696-.675v-2.18a.7.7 0 0 1-.17-.214 1.06 1.06 0 0 0-.948-.568zM15.753 7.8c-2.836-.46-4.67-.46-7.506 0-.291.046-.432.159-.936 1.022-.25.428-.637 1.128-1.33 1.664H18.02c-.694-.536-1.08-1.236-1.33-1.664-.505-.863-.646-.976-.937-1.023"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSportCarOutlined;
