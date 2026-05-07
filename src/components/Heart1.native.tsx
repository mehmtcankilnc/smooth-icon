import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgHeart1 = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M16.075 4c2.507 0 4.128 1.807 4.69 3.946.563 2.145.14 4.796-1.53 6.917-1.597 2.027-3.333 3.3-4.677 4.068-.672.383-1.246.64-1.659.804a9 9 0 0 1-.629.223l-.04.013q-.008 0-.012.003l-.005.002h-.003a1 1 0 0 1-.11.02l-.014.002q-.044.003-.086.002-.044.001-.087-.002l-.012-.002a1 1 0 0 1-.11-.02h-.003l-.005-.002-.013-.003-.04-.013-.138-.044a9 9 0 0 1-.49-.179 13 13 0 0 1-1.66-.804c-1.344-.768-3.08-2.041-4.677-4.068-1.67-2.12-2.093-4.772-1.53-6.917C3.797 5.807 5.418 4 7.925 4c1.152 0 2.068.277 2.78.729.583.37.999.839 1.295 1.312a4.14 4.14 0 0 1 1.295-1.312c.712-.452 1.628-.729 2.78-.729"
    />
  </Svg>
);
export default SvgHeart1;
