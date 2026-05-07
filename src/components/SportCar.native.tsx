import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgSportCar = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="M8 6.364c3-.485 5-.485 8 0 2.179.352 1.804 3.157 4 3.393.538.058 1 .447 1 .971v6.544a.74.74 0 0 1-.751.728h-1.248a.74.74 0 0 1-.751-.728v-.242H5.75v.242a.74.74 0 0 1-.751.728H3.751A.74.74 0 0 1 3 17.272v-6.544c0-.524.462-.913 1-.97 2.196-.237 1.821-3.042 4-3.394m1.75 7.272a.74.74 0 0 0-.75.728c0 .401.336.726.75.726h4.5c.414 0 .75-.325.75-.726a.74.74 0 0 0-.75-.728zm-3.25-.97c-.828 0-1.5.218-1.5.486s.672.969 1.5.969 1.5-.217 1.5-.485c0-.267-.672-.97-1.5-.97m11 0c-.828 0-1.5.703-1.5.97 0 .268.672.485 1.5.485s1.5-.7 1.5-.969c0-.268-.672-.485-1.5-.485m-1.747-4.868c-2.836-.458-4.67-.458-7.506 0-.291.048-.432.16-.936 1.023-.25.428-.637 1.128-1.33 1.664H18.02c-.694-.536-1.08-1.236-1.33-1.664-.505-.863-.646-.975-.937-1.023"
      clipRule="evenodd"
    />
  </Svg>
);
export default SvgSportCar;
