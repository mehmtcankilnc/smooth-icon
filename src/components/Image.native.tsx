import * as React from "react";
import Svg, { Path } from "react-native-svg";
import type { SvgProps } from "react-native-svg";
export interface NativeIconProps extends SvgProps {
  size?: number | string;
}
const SvgImage = ({ size = 24, ...props }: NativeIconProps) => (
  <Svg fill="none" viewBox="0 0 24 24" width={size} height={size} {...props}>
    <Path fill={props.color} d="M18 8.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0" />
    <Path
      fill={props.color}
      fillRule="evenodd"
      d="m21.498 15.071-.016.929L20 14.54l-2.39-2.151a2.751 2.751 0 0 0-4.02.368l-2.132 2.773-2.41-1.806a2.75 2.75 0 0 0-3.106-.133L4.001 14.8l-1.494.81C2.5 15.13 2.5 14.596 2.5 14V9.997c0-2.65 0-4.058.724-4.947l.155-.171c.769-.769 1.947-.865 4.125-.877L8.5 4h7c2.828 0 4.242 0 5.121.879S21.5 7.172 21.5 10v4q0 .573-.002 1.071M19.5 8.5a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0"
      clipRule="evenodd"
    />
    <Path
      fill={props.color}
      d="m9.175 18.5-1.173 1.499-.498-.001c-2.022-.011-3.183-.094-3.954-.722l-.171-.155c-.44-.44-.66-1.015-.77-1.836l1.435-.741 2.69-1.68a1.25 1.25 0 0 1 1.413.058l2.396 1.798zM21.32 17.71c-.126.6-.339 1.05-.699 1.411C19.742 20 18.328 20 15.5 20H10l1.065-1.5 3.713-4.83q.042-.053.088-.102a1.25 1.25 0 0 1 1.74-.064l3.352 3.016z"
    />
  </Svg>
);
export default SvgImage;
