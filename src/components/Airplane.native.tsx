import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgAirplane = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path
      fill={props.color}
      d="M10.326 2.25a1.75 1.75 0 0 0-1.683 2.23l1.272 4.452a.25.25 0 0 1-.241.318H7.88a.25.25 0 0 1-.166-.063L5.918 7.59c-1.287-1.143-3.277.063-2.86 1.732l.654 2.618a.25.25 0 0 1 0 .12l-.654 2.618c-.417 1.67 1.573 2.875 2.86 1.732l1.796-1.597a.25.25 0 0 1 .166-.063h1.794a.25.25 0 0 1 .241.318L8.643 19.52a1.75 1.75 0 0 0 1.683 2.23h.094a1.75 1.75 0 0 0 1.52-.882l3.423-5.992a.25.25 0 0 1 .217-.126h3.17c.925 0 1.686-.313 2.218-.845A2.7 2.7 0 0 0 21.75 12a2.7 2.7 0 0 0-.782-1.905c-.532-.532-1.293-.845-2.218-.845h-3.17a.25.25 0 0 1-.217-.126L11.94 3.132a1.75 1.75 0 0 0-1.52-.882z"
    />
  </Svg>
);
export default SvgAirplane;
